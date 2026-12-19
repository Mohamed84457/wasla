import ServicePageComponent from "./components/main";

interface IServicePage {
  params: {
    service: string;
  };
}

export default async function ServicePage({ params }: IServicePage) {
  const { service } = await params;
  return (
    <div>
      <ServicePageComponent service={service} />
    </div>
  );
}
