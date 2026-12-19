import ProviderProfilePage from "./components/main";

interface IProviderProfile {
  params: {
    provider: string;
  };
}

export default async function ProviderPage({ params }: IProviderProfile) {
  const { provider } = await params;
  
  return (
    <div className="p-4">
      <ProviderProfilePage provider={provider} />
    </div>
  );
}
