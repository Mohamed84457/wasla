import EditService from "./components/main";

interface IEditService {
  params: {
    service: string;
  };
}

export default async function EditMyServicePage({ params }: IEditService) {
  const { service } = await params;
  return (
    <main>
      <EditService serviceId={service} />
    </main>
  );
}
