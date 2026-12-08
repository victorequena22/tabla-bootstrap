# tabla-bootstrap

Tablas de datos paginadas para React, construidas sobre [react-bootstrap](https://react-bootstrap.github.io/) 2.

`Tabla` es una clase base: heredas de ella y defines las columnas (`Header`) y las filas (`Row`).
Incluye búsqueda, ordenamiento por columna y paginación.

## Requisitos

- **React** `>=18` y **react-dom** `>=18`
- **react-bootstrap** `>=2` (que usa **Bootstrap 5**)
- `@victorequena22/component-bootstrap` `>=2`
- `@victorequena22/utiles` `>=1`
- Bootstrap 5 cargado en tu app:
  ```html
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  ```

Todas son **peer dependencies**: instálalas en tu app para no duplicar copias de React.

## Instalación

```shell
npm install @victorequena22/tabla-bootstrap @victorequena22/component-bootstrap @victorequena22/utiles react react-dom react-bootstrap
```

## Uso

Define una clase que herede de `Tabla` y sobrescribe `Header` y `Row`:

```tsx
import { Tabla, Th } from '@victorequena22/tabla-bootstrap'

type Usuario = { id: number; nombre: string; correo: string }

class TablaUsuarios extends Tabla<{}> {
  buscarEn = ['nombre', 'correo']
  buscarLabel = 'USUARIOS'

  // Filas de la tabla
  Row = (u: Usuario) => (
    <tr key={u.id}>
      <td>{u.id}</td>
      <td>{u.nombre}</td>
      <td>{u.correo}</td>
    </tr>
  )

  // Encabezados (Th maneja el ordenamiento por columna)
  Header() {
    return (
      <tr>
        <Th width={60} label="id">ID</Th>
        <Th width="40%" label="nombre">Nombre</Th>
        <Th width="40%" label="correo">Correo</Th>
      </tr>
    )
  }

  // Origen de datos
  getItens() {
    return this.state.itens
  }
}

export default function App() {
  return <TablaUsuarios />
}
```

### Miembros de `Tabla`

| Miembro | Descripción |
| --- | --- |
| `state.itens` | Arreglo de datos (`any[]`) |
| `state.buscar` | Texto de búsqueda actual |
| `state.by` | Columna por la que se ordena |
| `state.orden` | `'asc'` \| `'desc'` |
| `buscarEn` | Campos en los que busca `busqueda()` |
| `fechas` | Campos tratados como fecha al ordenar |
| `buscarLabel` | Etiqueta del input de búsqueda (`'BUSCAR'` por defecto) |
| `mostar` | Filas por página (`7` por defecto) |
| `col` | `colSpan` de la fila de paginación |
| `Header()` | **Sobrescribe**: encabezados de la tabla |
| `Row(item)` | **Sobrescribe**: una fila |
| `getItens()` | **Sobrescribe**: datos a mostrar |
| `busqueda()` | Filtra con `busqueda()` de `@victorequena22/utiles` |
| `ordenar()` | Ordena con `ordenar()` de `@victorequena22/utiles` |

Si necesitas datos remotos, sobrescribe `getItens()` y llama a `this.setState({ itens })`
cuando lleguen.

## Componentes

| Componente | Descripción |
| --- | --- |
| `Tabla` | Clase base de tabla con búsqueda, orden y paginación |
| `CardBuscador` | `Tabla` dentro de una card, con botón "Nuevo" |
| `CardBuscadorAvanzado` | `CardBuscador` con un panel de búsqueda avanzada colapsable |
| `CardBuscadorAvanzadoLateral` | Variante con el panel avanzado al costado |
| `ModalBusqueda` | `Tabla` dentro de un modal |
| `Body` | Cuerpo de tabla paginado. Props: `itens`, `mostrar`, `row`, `col`, `children` |
| `Paginador` | Lista paginada con `row`, `mostrar`, `itens`, `style`, `bodyStyle` |
| `Paginacion` | Controles de paginación (escritorio) |
| `Th` | Celda de encabezado con flecha de orden. Props: `width`, `label`, `aling`, `by`, `orden`, `setOrden` |
| `THFila` | Celda de encabezado con tooltip |
| `THInput` | Celda de encabezado pensada para contener un input |

### Paginador

`Paginador` es la alternativa más simple cuando no necesitas la búsqueda de `Tabla`:

```tsx
import { Paginador } from '@victorequena22/tabla-bootstrap'

<Paginador
  itens={usuarios}
  mostrar={10}
  row={(u) => (
    <div key={u.id} className="d-flex border-bottom p-2">
      <span className="me-2">{u.id}</span>
      <span>{u.nombre}</span>
    </div>
  )}
/>
```

## Migración de 1.x a 2.x

- **React 18 → 19** y **react-bootstrap 1 → 2** (Bootstrap 5).
- `InputGroup.Prepend`/`Append` → `InputGroup.Text`.
- `Accordion.Toggle` → `Accordion.Button` en las variantes "Avanzado".
- Clases Bootstrap 4 → 5 (`mr-auto` → `me-auto`, `float-right` → `float-end`).
- `@victorequena22/component-bootstrap` pasa a `>=2`.
- `react`, `react-dom`, `react-bootstrap`, `component-bootstrap` y `utiles` pasan a
  **peer dependencies**.

## Licencia

ISC © Victor Requena
