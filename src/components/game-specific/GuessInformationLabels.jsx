// [label, column]: the column matches GuessRow's so mobile sizes labels and boxes the same.
const LABELS = [
  ['Name', 'name'], ['Team', 'team'], ['Earnings', 'earn'],
  ['Agent 1', 'agent'], ['Agent 2', 'agent'], ['Agent 3', 'agent'],
  ['K/D', 'num'], ['Assists/Rd', 'num'], ['ACS', 'num'],
]

function GuessInformationLabels() {
  return (
    <>
        <div id='guesses-label' className="row-container guess-grid gap-[0.5em] p-1">
            {LABELS.map(([label, col]) => (
                <div key={label} className={`stat-label col-${col} center`}>
                    <span className="stat-label-text">{label}</span>
                </div>
            ))}
        </div>
    </>
  )
}

export default GuessInformationLabels
