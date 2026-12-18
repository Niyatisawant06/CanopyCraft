
interface LogoUploaderProps {
  logo: string | null;
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
}

function LogoUploader({
  logo,
  onUpload,
  onRemove,
}: LogoUploaderProps) {
  return (
    <section className="option">
      <h3>03. Upload company logo</h3>

      <label className="upload-box">
        <span>＋ Upload your logo</span>

        <input
          type="file"
          accept="image/*"
          onChange={onUpload}
        />
      </label>

      {logo && (
        <div>
          <img
            className="logo-preview"
            src={logo}
            alt="Company logo"
          />

          <button type="button" onClick={onRemove}>
            Remove logo
          </button>
        </div>
      )}

      <p className="muted">
        {logo ? "Logo uploaded successfully." : "Upload your company logo."}
      </p>
    </section>
  );
}

export default LogoUploader;
