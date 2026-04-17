import type { Profile } from '@histomed/shared'

interface ProfileCardProps {
  profile: Profile
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={`${profile.firstName} ${profile.lastName}`}
            className="h-16 w-16 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-semibold text-blue-600">
            {profile.firstName[0]}
            {profile.lastName[0]}
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            {profile.firstName} {profile.lastName}
          </h2>
          {profile.bloodType && (
            <span className="text-sm text-gray-500">Tipo de sangre: {profile.bloodType}</span>
          )}
        </div>
      </div>
    </div>
  )
}
