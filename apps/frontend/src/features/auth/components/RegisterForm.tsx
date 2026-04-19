import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../../shared/components/ui/Button'
import { Input } from '../../../shared/components/ui/Input'
import { useAuth } from '../hooks/useAuth'

interface FieldErrors {
  firstName?: string
  lastName?: string
  email?: string
  password?: string
  confirmPassword?: string
}

export function RegisterForm() {
  const { register, isLoading, error } = useAuth()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {}
    if (!form.firstName.trim()) errors.firstName = 'El nombre es requerido'
    if (!form.lastName.trim()) errors.lastName = 'El apellido es requerido'
    if (!form.email) errors.email = 'El email es requerido'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Email inválido'
    if (!form.password) errors.password = 'La contraseña es requerida'
    else if (form.password.length < 6) errors.password = 'Mínimo 6 caracteres'
    if (form.password !== form.confirmPassword) errors.confirmPassword = 'Las contraseñas no coinciden'
    return errors
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errors = validate()
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})
    await register({
      email: form.email,
      password: form.password,
      firstName: form.firstName,
      lastName: form.lastName,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Crear cuenta</h2>
        <p className="mt-1 text-sm text-gray-500">Comienza a gestionar tu historial médico</p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Input
          label="Nombre"
          type="text"
          placeholder="Juan"
          value={form.firstName}
          onChange={update('firstName')}
          error={fieldErrors.firstName}
          autoComplete="given-name"
        />
        <Input
          label="Apellido"
          type="text"
          placeholder="García"
          value={form.lastName}
          onChange={update('lastName')}
          error={fieldErrors.lastName}
          autoComplete="family-name"
        />
      </div>

      <Input
        label="Email"
        type="email"
        placeholder="tu@email.com"
        value={form.email}
        onChange={update('email')}
        error={fieldErrors.email}
        autoComplete="email"
      />

      <Input
        label="Contraseña"
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={update('password')}
        error={fieldErrors.password}
        helperText="Mínimo 6 caracteres"
        autoComplete="new-password"
      />

      <Input
        label="Confirmar contraseña"
        type="password"
        placeholder="••••••••"
        value={form.confirmPassword}
        onChange={update('confirmPassword')}
        error={fieldErrors.confirmPassword}
        autoComplete="new-password"
      />

      <Button type="submit" isLoading={isLoading} className="w-full mt-1">
        Crear cuenta
      </Button>

      <p className="text-center text-sm text-gray-500">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="font-medium text-blue-600 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}
