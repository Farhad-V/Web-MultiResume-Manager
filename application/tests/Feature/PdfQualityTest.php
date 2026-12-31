<?php

namespace Tests\Feature;

use App\Models\Resume;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PdfQualityTest extends TestCase
{
    use RefreshDatabase;

    private function fixturePhoto(): string
    {
        return base64_decode('iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAAB80lEQVR4nO2a0U0DMRBEE0Rz1EENVEEN1EE3NEAHfPHhCKEkaLjd9awtvfcZKcr43ewlOfv88fl1gr956A6wOggSIEiAIAGCBAgSIEiAIAGCBAgSIEiAIAGCBAgSPHYHuPD0/HL74vvbqz/JFefe50F3vdzSaKpN0D/V/KZFU889KGAn/K4kDYIy6/Q7cgvKr9DsyCqoam1ORz5BtauyOeKHosAkaMYF95SIBgkQJHAImjcLhimjQQIECRAkQJAAQQIECRyC5j3oMjxCo0ECBAlMgmbMgucRNQ0S+ATVXnDbDoe1QVWrcu7/uEcsvzbz7ljDPSizQv/eYc9NOrbOlp1V9uYFzYJ+4HTHrvBDUYAgAYIECBIgSIAgAYIECBI0n5Pmr8YdkicOzLJ8gspPYnhMTRdkOKEy1dREQebzupM0TRHUciR+UK6p/mu+0c6MTy8W1GtnRoayEVtBzRUl41bToAXtnIpSFQha084gny0raGU7g2RC/qwKUoLWr88gkzMuaBc7g3BaRkwQFLRXfQaxzDRIEBG0Y30GgeQ0SIAgwWFB+87X4Gh+GiRAkABBAgQJECRAkABBAgQJDgta4exyhqP5aZAAQYKIoH2nLJCcBgmCgnYsUSwzDRLEBe1VonDaVIN2cZTJyYgJsoLWL1Ey4Td4C5zlafmF6gAAAABJRU5ErkJggg==', true);
    }

    private function fixture(string $key, string $theme, bool $dense): Resume
    {
        $resume = User::factory()->create(['email' => "private-$key@example.test"])->resumes()->create([
            'title' => 'Synthetic developer resume', 'full_name' => 'Synthetic Candidate',
            'public_link' => "pdf-quality-$key", 'status' => 'active',
            'download_resume_type' => 'both', 'skill_display_style' => 'compact', 'theme' => $theme,
            'resume_password_hash' => Hash::make('fixture-password'),
        ]);
        if (!$dense) {
            return $resume;
        }
        $resume->update([
            'job_position' => 'Softwareentwickler – Qualität', 'email' => 'candidate@example.test',
            'phone' => '+49 123 456 789', 'address' => 'Teststraße 1', 'postal_code' => '12345',
            'city' => 'München', 'country' => 'Deutschland',
            'website' => 'https://example.test/website', 'linkedin' => 'https://example.test/linkedin',
            'github' => 'https://example.test/github',
            'professional_summary' => "Résumé café: Überblick über Qualität und Tests. Пример текста.\nSecond summary line.",
            'profile_photo' => 'resume-profile-photos/fixture.png',
        ]);
        // Handmade abstract raster fixture; no real person or external image request.
        $photo = $this->fixturePhoto();
        Storage::disk('private')->put($resume->profile_photo, $photo);
        Storage::disk('private')->put('certificate-files/fixture.png', $photo);
        for ($i = 1; $i <= 24; $i++) {
            $resume->skills()->create(['skill_category' => 'Engineering skills', 'skill_name' => "Skill $i", 'skill_level' => 'Advanced', 'evidence_label' => 'Evidence', 'evidence_url' => "https://example.test/evidence/$i"]);
        }
        $resume->languages()->create(['language_name' => 'Deutsch', 'proficiency_level' => 'Advanced']);
        for ($i = 1; $i <= 8; $i++) {
            $resume->experiences()->create([
                'job_title' => "Role $i", 'company_name' => 'Fictional employer', 'start_date' => '2020-03-15',
                'end_date' => $i === 1 ? null : '2022-10-12',
                'description' => str_repeat('Designed test fixtures and verified API behavior with readable reports. ', $i === 4 ? 95 : 8)." ENDROLE$i",
            ]);
        }
        $resume->educations()->create(['institution_name' => 'Fictional University', 'degree' => 'Bachelor', 'start_date' => '2015-09-01', 'end_date' => '2018-01-31', 'description' => 'Synthetic education record.']);
        $resume->certificates()->create(['certificate_title' => 'Synthetic certificate', 'issuer' => 'Fictional issuer', 'issue_date' => '2025-05-20', 'credential_id' => 'QA-2025', 'credential_url' => 'https://example.test/certificate', 'related_project_title' => 'Synthetic project', 'related_project_link' => 'https://example.test/related', 'certificate_file' => 'certificate-files/fixture.png', 'description' => 'Credential metadata only.']);
        $resume->projects()->create(['project_title' => 'Synthetic project', 'project_description' => 'Unbroken value: '.str_repeat('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 8).' ENDTOKEN', 'project_link' => 'https://example.test/repository', 'project_link_label' => 'Repository', 'demo_url' => 'https://example.test/demo', 'demo_label' => 'Demo']);
        $resume->interests()->create(['interest_name' => 'Reading', 'description' => 'Fictional hobbies. ENDRESUME']);
        return $resume;
    }

    public function test_missing_invalid_or_nonportrait_paths_do_not_prevent_pdf_download(): void
    {
        Storage::fake('private');
        $resume = $this->fixture('invalid-photo', 'professional_blue', false);
        Storage::disk('private')->put('resume-profile-photos/invalid.png', 'not an image');
        Storage::disk('private')->put('certificate-files/private.png', $this->fixturePhoto());
        $this->withSession(['public_resume_access_'.$resume->id => $resume->publicAccessToken()]);
        $other = $this->fixture('other-owner', 'professional_blue', false);
        $other->update(['profile_photo' => 'resume-profile-photos/fixture.png']);
        Storage::disk('private')->put($other->profile_photo, $this->fixturePhoto());
        $this->get(route('public.resume.download-generated-pdf', $other->public_link))
            ->assertRedirect(route('public.resume.password', $other->public_link));
        foreach (['resume-profile-photos/missing.png', 'resume-profile-photos/invalid.png', 'certificate-files/private.png', 'https://example.test/photo.png', 'resume-profile-photos/../certificate-files/private.png'] as $path) {
            $resume->update(['profile_photo' => $path]);
            $response = $this->get(route('public.resume.download-generated-pdf', $resume->public_link))->assertOk();
            $this->assertStringStartsWith('%PDF-', $response->getContent());
            $this->assertStringNotContainsString('/Subtype /Image', $response->getContent());
        }
    }

    public function test_download_filenames_are_safe_for_accented_titles_with_path_separators(): void
    {
        Storage::fake('private');
        $resume = $this->fixture('filename', 'professional_blue', false);
        $resume->update(['full_name' => null, 'title' => 'Quality / Research Résumé']);
        $this->withSession(['public_resume_access_'.$resume->id => $resume->publicAccessToken()]);
        $generated = $this->get(route('public.resume.download-generated-pdf', $resume->public_link))
            ->assertOk()->assertDownload('quality-research-resume-generated-resume.pdf');
        $resume->update(['uploaded_resume_file' => 'uploaded-resumes/safe.pdf']);
        Storage::disk('private')->put($resume->uploaded_resume_file, $generated->getContent());
        $this->get(route('public.resume.download-uploaded-pdf', $resume->public_link))
            ->assertOk()->assertDownload('quality-research-resume-uploaded-resume.pdf');
    }

    public function test_generated_pdf_matrix_and_private_downloads(): void
    {
        $this->withoutVite();
        Storage::fake('private');
        $matrix = ['short' => ['professional_blue', false], 'blue' => ['professional_blue', true], 'dark' => ['dark_modern', true], 'light' => ['minimal_light', true], 'multilingual' => ['professional_blue', false]];
        foreach ($matrix as $key => [$theme, $dense]) {
            $resume = $this->fixture($key, $theme, $dense);
            if ($key === 'multilingual') {
                // Exploratory script coverage. Latin/Cyrillic is gated; Persian/CJK support is reported separately.
                $resume->update(['professional_summary' => 'Latin café. فارسی نمونه. 中文示例. ENDUNICODE']);
            }
            $generated = route('public.resume.download-generated-pdf', $resume->public_link);
            $uploaded = route('public.resume.download-uploaded-pdf', $resume->public_link);
            $password = route('public.resume.password', $resume->public_link);
            $this->get($generated)->assertRedirect($password);
            $this->get($uploaded)->assertRedirect($password);
            $this->post(route('public.resume.verify', $resume->public_link), ['resume_password' => 'fixture-password'])->assertRedirect(route('public.resume.view', $resume->public_link));
            $page = $this->get(route('public.resume.view', $resume->public_link))->assertOk()->assertSee('Synthetic Candidate')->assertSee('data-resume-style="'.$theme.'"', false);
            if ($dense) {
                $page->assertSee('Teststraße 1')->assertSee('12345 München')->assertSee('Mar 2020')->assertSee('Oct 2022')->assertSee('May 2025')->assertSee('https://example.test/repository')->assertSee('https://example.test/demo')->assertSee('Certificate File');
            }
            $response = $this->get($generated)->assertOk()->assertDownload('synthetic-candidate-generated-resume.pdf')->assertHeader('content-type', 'application/pdf');
            $pdf = $response->getContent();
            $this->assertStringStartsWith('%PDF-', $pdf);
            $this->assertGreaterThan(1000, strlen($pdf));
            if ($directory = getenv('PDF_QA_ARTIFACTS')) {
                if (!is_dir($directory)) mkdir($directory, 0700, true);
                file_put_contents($directory."/$key.pdf", $pdf);
            }
            // Use an actual generated PDF as the independently stored original, not a fake signature string.
            $path = "uploaded-resumes/$key.pdf";
            Storage::disk('private')->put($path, $pdf);
            $resume->update(['uploaded_resume_file' => $path]);
            $original = $this->get($uploaded)->assertOk()->assertDownload('synthetic-candidate-uploaded-resume.pdf');
            $this->assertSame($pdf, $original->streamedContent());
            $resume->update(['download_resume_type' => 'uploaded']);
            $this->get($generated)->assertForbidden();
            $resume->update(['download_resume_type' => 'generated']);
            $this->get($uploaded)->assertForbidden();
            $resume->update(['download_resume_type' => 'both', 'resume_password_hash' => Hash::make('new-password')]);
            $this->get($generated)->assertRedirect($password);
            $this->get($uploaded)->assertRedirect($password);
            $resume->update(['status' => 'inactive']);
            $this->get($generated)->assertNotFound();
            $this->get($uploaded)->assertNotFound();
        }
    }
}
