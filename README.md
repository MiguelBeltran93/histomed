# Histomed 🏥

App móvil de historial médico personal. Permite gestionar documentos médicos, medicamentos y citas desde una interfaz web que simula una app nativa.

## Stack

- React 19
- Create React App
- Estilos inline (sin dependencias de UI externas)

## Cómo correr el proyecto

```bash
npm install
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Flujo de trabajo — GitFlow

### Ramas principales

| Rama | Propósito |
|------|-----------|
| `main` | Código en producción. Solo recibe merges desde `release/*` y `hotfix/*`. |
| `develop` | Rama de integración. Base para todos los features. |

### Ramas de soporte

| Tipo | Nomenclatura | Nace de | Mergea a |
|------|-------------|---------|----------|
| Feature | `feature/nombre-feature` | `develop` | `develop` |
| Release | `release/x.x.x` | `develop` | `main` + `develop` |
| Hotfix | `hotfix/nombre-fix` | `main` | `main` + `develop` |

### Flujo para un nuevo feature

```bash
# 1. Crear rama desde develop
git checkout develop
git checkout -b feature/nombre-feature

# 2. Desarrollar y hacer commits
git add .
git commit -m "feat: descripción del cambio"

# 3. Mergear de vuelta a develop al terminar
git checkout develop
git merge --no-ff feature/nombre-feature
git branch -d feature/nombre-feature
git push origin develop
```

### Convención de commits

```
feat:     nueva funcionalidad
fix:      corrección de bug
refactor: refactorización sin cambio de comportamiento
style:    cambios de estilos / UI
docs:     documentación
chore:    tareas de mantenimiento (deps, config)
```

### Flujo para un release

```bash
git checkout develop
git checkout -b release/1.0.0

# ajustes finales, bump de versión...

git checkout main
git merge --no-ff release/1.0.0
git tag -a v1.0.0 -m "Release 1.0.0"

git checkout develop
git merge --no-ff release/1.0.0
git branch -d release/1.0.0
```

### Flujo para un hotfix

```bash
git checkout main
git checkout -b hotfix/nombre-fix

# fix urgente...

git checkout main
git merge --no-ff hotfix/nombre-fix
git tag -a v1.0.1 -m "Hotfix 1.0.1"

git checkout develop
git merge --no-ff hotfix/nombre-fix
git branch -d hotfix/nombre-fix
```
