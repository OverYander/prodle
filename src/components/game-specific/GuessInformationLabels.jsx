const LABELS = ['Name', 'Team', 'Earnings', 'Agent 1', 'Agent 2', 'Agent 3', 'K/D', 'Assists/Rd', 'ACS']

function GuessInformationLabels() {
  return (
    <>
        <div id='guesses-label' className="row-container guess-grid gap-[0.5em] p-1">
            {LABELS.map(label => (
                <div key={label} className="stat-label center">
                    <span className="stat-label-text">{label}</span>
                </div>
            ))}
        </div>
    </>
  )
}

export default GuessInformationLabels
