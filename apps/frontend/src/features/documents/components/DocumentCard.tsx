import { Card } from '@/shared/components/ui/Card'

interface DocumentCardProps {
  title: string
  category: string
  date?: string
  issuer?: string
  onClick?: () => void
}

export function DocumentCard({ title, category, date, issuer, onClick }: DocumentCardProps) {
  return (
    <Card
      padding="sm"
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">{title}</p>
          {issuer && <p className="text-xs text-gray-500 mt-0.5">{issuer}</p>}
        </div>
        <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 shrink-0">
          {category}
        </span>
      </div>
      {date && <p className="text-xs text-gray-400 mt-2">{date}</p>}
    </Card>
  )
}
