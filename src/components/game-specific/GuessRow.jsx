const agentImages = import.meta.glob('../../assets/img/valorant/agents/*.png', { eager: true, import: 'default' })

function agentImage(agent) {
  return agentImages[`../../assets/img/valorant/agents/${agent.toLowerCase()}.png`]
}

const statusColor = {
  correct: 'bg-green-600',
  partial: 'bg-yellow-500',
  wrong: 'bg-red-700',
}

const arrow = { up: '▲', down: '▼' }

// col: which column the box is in (name, team, earn, agent, num); mobile CSS sizes each column.
// The arrow has a class per direction so mobile can put ▲ above the number and ▼ below it.
function Cell({ result, col = '', className = '', children }) {
  return (
    <div className={`stat col-${col} center flex-col border-2 border-dullblue-base text-center p-1 ${statusColor[result?.status] ?? ''} ${className}`}>
      <div className="stat-text center flex-col">
        {children}
        {result?.direction && <span className={`stat-arrow ${result.direction}`}>{arrow[result.direction]}</span>}
      </div>
    </div>
  )
}

function GuessRow({ name='', team='', winnings='', most_played_agents=[], avg_kda='', assists_per_round='', acs='', results={} }) {
  return (
    <>
        <div className="guess-body row-container guess-grid gap-[0.5em] p-1">
            <Cell col="name" result={results.name}>{name}</Cell>
            <Cell col="team" result={results.team}>{team ?? 'Free agent'}</Cell>
            <Cell col="earn" result={results.winnings}>{winnings ?? '$0'}</Cell>
            {/* One box per agent, most played on the left; each is colored by its own slot. */}
            {most_played_agents.map((agent, i) => (
                <Cell key={agent} col="agent" result={results.most_played_agents?.[i]}>
                    <div className="agent-logo center" title={agent}>
                        {agentImage(agent) ? <img src={agentImage(agent)} alt={agent}/> : agent}
                    </div>
                </Cell>
            ))}
            <Cell col="num" result={results.avg_kda}>{avg_kda}</Cell>
            <Cell col="num" result={results.assists_per_round}>{assists_per_round}</Cell>
            <Cell col="num" result={results.acs}>{acs}</Cell>
        </div>
    </>
  )
}

export default GuessRow
