import UploadDropzone from "@/components/upload-dropzone";

export default function UploadPage() {
  return (
    <section className="grid gap-6">
      <h2 className="text-2xl font-semibold text-brand-800">
        Upload materials
      </h2>
      <UploadDropzone />
    </section>
  );
}
