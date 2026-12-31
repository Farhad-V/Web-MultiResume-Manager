<?php

namespace App\Http\Controllers;

use App\Models\Resume;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use League\Flysystem\FilesystemException;
use Barryvdh\DomPDF\Facade\Pdf;

class PublicResumeController extends Controller
{
    public function showPasswordForm(string $publicLink)
    {
        $resume = Resume::where('public_link', $publicLink)
            ->where('status', 'active')
            ->firstOrFail();

        if (!$resume->resume_password_hash) {
            return redirect()->route('public.resume.view', $resume->public_link);
        }

        return view('public.resume-password', compact('resume'));
    }

    public function verifyPassword(Request $request, string $publicLink)
    {
        $resume = Resume::where('public_link', $publicLink)
            ->where('status', 'active')
            ->firstOrFail();

        if (!$resume->resume_password_hash) {
            return redirect()->route('public.resume.view', $resume->public_link);
        }

        $request->validate([
            'resume_password' => ['required', 'string'],
        ]);

        if (!Hash::check($request->resume_password, $resume->resume_password_hash)) {
            return redirect()
                ->back()
                ->with('error', 'Incorrect password.');
        }

        session([
            'public_resume_access_' . $resume->id => $resume->publicAccessToken(),
        ]);

        return redirect()->route('public.resume.view', $resume->public_link);
    }

    public function view(string $publicLink)
    {
        $resume = Resume::with([
            'user.profile',
            'skills',
            'languages',
            'interests',
            'experiences',
            'educations',
            'projects',
            'certificates',
        ])
            ->where('public_link', $publicLink)
            ->where('status', 'active')
            ->firstOrFail();

        if (!$resume->allowsPublicAccess(request())) {
            return redirect()->route('public.resume.password', $resume->public_link);
        }

        /*
        |--------------------------------------------------------------------------
        | Track Resume View
        |--------------------------------------------------------------------------
        | This counter is only stored in the database.
        | It must NOT be shown to the employer on the public resume page.
        */
        $resume->increment('view_count');

        $resume->update([
            'last_viewed_at' => now(),
        ]);

        return view('public.resume-view', compact('resume'));
    }

    public function downloadGeneratedPdf(string $publicLink)
    {
        $resume = Resume::with([
            'user.profile',
            'skills',
            'languages',
            'interests',
            'experiences',
            'educations',
            'projects',
            'certificates',
        ])
            ->where('public_link', $publicLink)
            ->where('status', 'active')
            ->firstOrFail();

        if (!$resume->allowsPublicAccess(request())) {
            return redirect()->route('public.resume.password', $resume->public_link);
        }

        if (!in_array($resume->download_resume_type, ['generated', 'both'], true)) {
            abort(403, 'Generated PDF download is not enabled for this resume.');
        }

        $fileName = $this->pdfFilename($resume, 'generated');

        $pdf = Pdf::loadView('public.resume-pdf', [
            'resume' => $resume,
            'portraitDataUri' => $this->pdfPortrait($resume),
        ])->setPaper('a4', 'portrait');

        return $pdf->download($fileName);
    }

    private function pdfFilename(Resume $resume, string $kind): string
    {
        $stem = rtrim(Str::limit(Str::slug($resume->full_name ?: $resume->title), 180, ''), '-') ?: 'resume';

        return $stem.'-'.$kind.'-resume.pdf';
    }

    /** Embed only this authorized resume's own locally stored, bounded raster portrait. */
    private function pdfPortrait(Resume $resume): ?string
    {
        $path = $resume->profile_photo;
        if (!$path || !preg_match('~\Aresume-profile-photos/[A-Za-z0-9_-]+\.(?:jpe?g|png|webp)\z~i', $path)) {
            return null;
        }

        try {
            $disk = Storage::disk('private');
            if (!$disk->exists($path) || $disk->size($path) > 2 * 1024 * 1024) {
                return null;
            }
            $bytes = $disk->get($path);
        } catch (FilesystemException) {
            // A missing/unreadable optional portrait must not prevent the resume download.
            return null;
        }
        $dimensions = $bytes ? @getimagesizefromstring($bytes) : false;
        if (!$dimensions || strlen($bytes) > 2 * 1024 * 1024 || $dimensions[0] * $dimensions[1] > 16_000_000
            || !in_array($dimensions['mime'], ['image/jpeg', 'image/png', 'image/webp'], true)) {
            return null;
        }

        return 'data:'.$dimensions['mime'].';base64,'.base64_encode($bytes);
    }

    public function downloadUploadedPdf(string $publicLink)
    {
        $resume = Resume::where('public_link', $publicLink)
            ->where('status', 'active')
            ->firstOrFail();

        if (!$resume->allowsPublicAccess(request())) {
            return redirect()->route('public.resume.password', $resume->public_link);
        }

        if (!in_array($resume->download_resume_type, ['uploaded', 'both'], true)) {
            abort(403, 'Uploaded PDF download is not enabled for this resume.');
        }

        if (
            !$resume->uploaded_resume_file ||
            !Storage::disk('private')->exists($resume->uploaded_resume_file)
        ) {
            abort(404, 'Uploaded resume file not found.');
        }

        $fileName = $this->pdfFilename($resume, 'uploaded');

        return Storage::disk('private')->download($resume->uploaded_resume_file, $fileName);
    }
}