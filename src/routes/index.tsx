import { Resource } from 'ra-core'
import { tanStackRouterProvider } from 'ra-router-tanstack'
import { createFileRoute } from '@tanstack/react-router'
import { Admin, ShowGuesser } from '@/components/admin'

import { dataProvider } from '@/dataProvider.ts'
import { UserCreate, UserEdit, UserList } from "@/components/app/users.tsx";

export const Route = createFileRoute('/')({ component: App })

export function App() {
  return (
    <Admin routerProvider={tanStackRouterProvider} dataProvider={dataProvider}>
      <Resource
        name={'users'}
        list={UserList}
        show={ShowGuesser}
        edit={UserEdit}
        create={UserCreate}
      />
    </Admin>
  )
}
