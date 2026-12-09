import { Check, Clock3 } from 'lucide-react'
import { disciplineNames, type Discipline, type Problem } from '../problems/types'

export function Status({ status }: { status: Problem['status'] }) {
  return <span className="status">{status === 'pending' ? <><Clock3 /> Pendiente</> : <><Check /> Disponible</>}</span>
}

export function DisciplineLabel({ discipline }: { discipline: Discipline }) {
  return <span className={'discipline discipline-' + discipline}>{disciplineNames[discipline]}</span>
}
