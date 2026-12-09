import { disciplineNames, type Discipline } from '../problems/types'

export function DisciplineLabel({ discipline }: { discipline: Discipline }) {
  return <span className={'discipline discipline-' + discipline}>{disciplineNames[discipline]}</span>
}
