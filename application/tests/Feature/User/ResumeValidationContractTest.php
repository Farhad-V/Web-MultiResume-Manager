<?php

namespace Tests\Feature\User;

use App\Models\Resume;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ResumeValidationContractTest extends TestCase
{
    use RefreshDatabase;

    public function test_create_and_update_keep_their_distinct_validation_contracts(): void
    {
        $owner = User::factory()->create(['role' => 'user', 'status' => 'active']);

        $this->actingAs($owner)
            ->post(route('user.resumes.store'), $this->payload(['resume_password' => 'short']))
            ->assertSessionHasErrors('resume_password');
        $this->assertDatabaseCount('resumes', 0);

        $resume = $this->createResume($owner, ['resume_password' => 'valid-password', 'status' => 'inactive']);
        $this->assertSame('active', $resume->status);
        $originalHash = $resume->resume_password_hash;
        $this->assertTrue(Hash::check('valid-password', $originalHash));

        $this->put(route('user.resumes.update', $resume), $this->payload([
            'remove_profile_photo' => 'not-a-boolean',
        ]))->assertSessionHasErrors(['status', 'remove_profile_photo']);

        $this->put(route('user.resumes.update', $resume), $this->payload([
            'status' => 'inactive',
            'resume_password' => 'short',
        ]))->assertSessionHasNoErrors();

        $resume->refresh();
        $this->assertSame('inactive', $resume->status);
        $this->assertSame($originalHash, $resume->resume_password_hash);
    }

    public function test_common_section_rules_are_enforced_on_both_create_and_update(): void
    {
        $owner = User::factory()->create(['role' => 'user', 'status' => 'active']);
        $resume = $this->createResume($owner);
        $invalid = $this->payload([
            'status' => 'active',
            'skills' => [['skill_name' => 'PHP', 'evidence_url' => 'ftp://example.test/skill']],
            'educations' => [['institution_name' => 'University', 'start_date' => '2023-02', 'end_date' => '2023-01']],
            'experiences' => [['company_name' => 'Company', 'start_date' => '2222-01']],
        ]);
        $fields = ['skills.0.evidence_url', 'educations.0.end_date', 'experiences.0.start_date'];

        $this->post(route('user.resumes.store'), $invalid)->assertSessionHasErrors($fields);
        $this->put(route('user.resumes.update', $resume), $invalid)->assertSessionHasErrors($fields);

        $this->assertDatabaseCount('resumes', 1);
        $this->assertDatabaseCount('resume_skills', 0);
        $this->assertDatabaseCount('resume_educations', 0);
        $this->assertDatabaseCount('resume_experiences', 0);
    }

    public function test_update_rejects_repeated_certificate_ids_without_changing_the_record(): void
    {
        $owner = User::factory()->create(['role' => 'user', 'status' => 'active']);
        $resume = $this->createResume($owner);
        $certificate = $resume->certificates()->create(['certificate_title' => 'Original certificate']);

        $this->put(route('user.resumes.update', $resume), $this->payload([
            'status' => 'active',
            'certificates' => [
                ['id' => $certificate->id, 'certificate_title' => 'First replacement'],
                ['id' => $certificate->id, 'certificate_title' => 'Second replacement'],
            ],
        ]))->assertSessionHasErrors(['certificates.0.id', 'certificates.1.id']);

        $this->assertDatabaseCount('resume_certificates', 1);
        $this->assertSame('Original certificate', $certificate->refresh()->certificate_title);
    }

    private function createResume(User $owner, array $overrides = []): Resume
    {
        $this->actingAs($owner)
            ->post(route('user.resumes.store'), $this->payload($overrides))
            ->assertSessionHasNoErrors();

        return $owner->resumes()->firstOrFail();
    }

    private function payload(array $overrides = []): array
    {
        return array_replace([
            'title' => 'Validation contract resume',
            'download_resume_type' => 'generated',
            'skill_display_style' => 'compact',
            'theme' => 'professional_blue',
        ], $overrides);
    }
}
