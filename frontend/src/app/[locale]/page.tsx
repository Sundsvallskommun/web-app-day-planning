import Start from '@components/start-page/start.component';
import DefaultLayout from '@layouts/default-layout/default-layout.component';
import Main from '@layouts/main/main.component';

export default function StartPage() {
  return (
    <DefaultLayout>
      <Main>
        <Start />
      </Main>
    </DefaultLayout>
  );
}
