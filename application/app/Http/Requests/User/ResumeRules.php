<?php

namespace App\Http\Requests\User;

use App\Models\Resume;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

final class ResumeRules
{
    public static function forCreate(Request $request): array
    {
        return self::rules($request, null);
    }

    public static function forUpdate(Request $request, Resume $resume): array
    {
        return self::rules($request, $resume);
    }

    private static function rules(Request $request, ?Resume $resume): array
    {
        return [
            ...self::profileRules($resume),
            ...self::presentationRules(),
            ...self::sectionRules($request),
            ...self::certificateRules($resume),
        ];
    }

    private static function profileRules(?Resume $resume): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'job_position' => ['nullable', 'string', 'max:255'],
            ...($resume === null
                ? ['resume_password' => ['nullable', 'string', 'min:6']]
                : ['status' => ['required', 'in:active,inactive']]),
            'full_name' => ['nullable', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'address' => ['nullable', 'string'],
            'postal_code' => ['nullable', 'string', 'max:30'],
            'city' => ['nullable', 'string', 'max:255'],
            'country' => ['nullable', 'string', 'max:255'],
            'website' => ['nullable', 'url', 'max:2048'],
            'linkedin' => ['nullable', 'url', 'max:2048'],
            'github' => ['nullable', 'url', 'max:2048'],
            'professional_summary' => ['nullable', 'string'],
            'profile_photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            ...($resume === null ? [] : ['remove_profile_photo' => ['nullable', 'boolean']]),
        ];
    }

    private static function presentationRules(): array
    {
        return [
            'uploaded_resume_file' => ['nullable', 'file', 'mimes:pdf', 'max:5120'],
            'download_resume_type' => ['required', 'in:generated,uploaded,both'],
            'skill_display_style' => ['required', 'string', 'in:compact,cards'],
            'theme' => ['required', 'string', 'in:professional_blue,dark_modern,minimal_light'],
        ];
    }

    private static function sectionRules(Request $request): array
    {
        return [
            'skills' => ['nullable', 'array'],
            'skills.*.skill_category' => ['nullable', 'string', 'max:255'],
            'skills.*.skill_name' => ['nullable', 'string', 'max:255'],
            'skills.*.evidence_label' => ['nullable', 'string', 'max:100'],
            'skills.*.evidence_url' => ['nullable', 'url:http,https', 'max:2048'],
            'skills.*.skill_level' => ['nullable', 'string', 'max:255'],

            'languages' => ['nullable', 'array'],
            'languages.*.language_name' => ['nullable', 'string', 'max:255'],
            'languages.*.proficiency_level' => ['nullable', 'string', 'max:255'],

            'interests' => ['nullable', 'array'],
            'interests.*.interest_name' => ['nullable', 'string', 'max:255'],
            'interests.*.description' => ['nullable', 'string'],

            'educations' => ['nullable', 'array'],
            'educations.*.institution_name' => ['nullable', 'string', 'max:255'],
            'educations.*.degree' => ['nullable', 'string', 'max:255'],
            'educations.*.field_of_study' => ['nullable', 'string', 'max:255'],
            'educations.*.start_date' => ['nullable', 'date'],
            'educations.*.end_date' => [
                'nullable',
                'date',
                self::endMonthNotBeforeStart($request),
            ],
            'educations.*.description' => ['nullable', 'string'],

            'experiences' => ['nullable', 'array'],
            'experiences.*.company_name' => ['nullable', 'string', 'max:255'],
            'experiences.*.job_title' => ['nullable', 'string', 'max:255'],
            'experiences.*.start_date' => ['nullable', 'date', 'before_or_equal:today'],
            'experiences.*.end_date' => [
                'nullable',
                'date',
                'before_or_equal:today',
                self::endMonthNotBeforeStart($request),
            ],
            'experiences.*.description' => ['nullable', 'string'],

            'projects' => ['nullable', 'array'],
            'projects.*.project_title' => ['nullable', 'string', 'max:255'],
            'projects.*.project_description' => ['nullable', 'string'],
            'projects.*.project_link_label' => ['nullable', 'string', 'max:100'],
            'projects.*.demo_label' => ['nullable', 'string', 'max:100'],
            'projects.*.demo_url' => ['nullable', 'url:http,https', 'max:2048'],
            'projects.*.project_link' => ['nullable', 'url:http,https', 'max:255'],
        ];
    }

    private static function certificateRules(?Resume $resume): array
    {
        return [
            'certificates' => ['nullable', 'array'],
            ...($resume === null ? [] : [
                'certificates.*.id' => [
                    'nullable',
                    'integer',
                    'distinct',
                    Rule::exists('resume_certificates', 'id')->where(
                        fn ($query) => $query->where('resume_id', $resume->id)
                    ),
                ],
            ]),
            'certificates.*.certificate_title' => ['nullable', 'string', 'max:255'],
            'certificates.*.issuer' => ['nullable', 'string', 'max:255'],
            'certificates.*.issue_date' => ['nullable', 'date'],
            'certificates.*.credential_id' => ['nullable', 'string', 'max:255'],
            'certificates.*.credential_url' => ['nullable', 'url', 'max:255'],
            'certificates.*.certificate_file' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp', 'max:4096'],
            'certificates.*.description' => ['nullable', 'string'],
            'certificates.*.related_project_title' => ['nullable', 'string', 'max:255'],
            'certificates.*.related_project_link' => ['nullable', 'url', 'max:255'],
        ];
    }

    private static function endMonthNotBeforeStart(Request $request): Closure
    {
        return function ($attribute, $value, $fail) use ($request) {
            $start = $request->input(str_replace('.end_date', '.start_date', $attribute));

            if (is_string($start) && is_string($value)
                && preg_match('/^\d{4}-\d{2}-\d{2}$/', $start)
                && preg_match('/^\d{4}-\d{2}-\d{2}$/', $value)
                && substr($value, 0, 7) < substr($start, 0, 7)) {
                $fail('The end month must be the same as or after the start month.');
            }
        };
    }
}
