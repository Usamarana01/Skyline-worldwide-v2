// Hidden field that people never see or fill in. Bots that fill every input give
// themselves away, and the API drops their submission without sending email.
export function FormTrap({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="form-trap" aria-hidden="true">
      <label>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  )
}
