interface IPronsDisplay {
  mainText: string;
  mainColor?:string,
  secondaryText?: string;
}

const PronsDisplay = ({ mainText, secondaryText,mainColor="text-primary-color" }: IPronsDisplay) => {
  return (
    <div className="bg-indigo-100  rounded-xl shadow-2xl transform hover:shadow-xl hover:-translate-y-1 transition-all duration-150 w-full flex flex-col items-center justify-center p-2 m-2 ">
      <h1 className={`${mainColor} text-md`}>{mainText}</h1>
      <p className="text-sm">{secondaryText}</p>
    </div>
  );
};

export default PronsDisplay;
