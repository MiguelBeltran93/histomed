export class ProfileEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly dateOfBirth: Date | null,
    public readonly phone: string | null,
    public readonly avatarUrl: string | null,
    public readonly bloodType: string | null,
    public readonly allergies: string[],
    public readonly address: string | null,
    public readonly emergencyContactName: string | null,
    public readonly emergencyContactPhone: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`
  }

  static create(props: {
    id: string
    userId: string
    firstName: string
    lastName: string
    dateOfBirth?: Date | null
    phone?: string | null
    avatarUrl?: string | null
    bloodType?: string | null
    allergies?: string[]
    address?: string | null
    emergencyContactName?: string | null
    emergencyContactPhone?: string | null
  }): ProfileEntity {
    return new ProfileEntity(
      props.id,
      props.userId,
      props.firstName,
      props.lastName,
      props.dateOfBirth ?? null,
      props.phone ?? null,
      props.avatarUrl ?? null,
      props.bloodType ?? null,
      props.allergies ?? [],
      props.address ?? null,
      props.emergencyContactName ?? null,
      props.emergencyContactPhone ?? null,
      new Date(),
      new Date()
    )
  }
}
