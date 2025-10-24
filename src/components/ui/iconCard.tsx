
interface icon {
  title: string;
  imageUrl: string;
};


interface IconCardProps {
  icon: icon;
};


export default function IconCard({icon}: IconCardProps) {
    return (
        
            <button className="bg-[#26262b] border-0 cursor-pointer w-13 h-13 p-1.5 rounded-lg hover:bg-gray-600">
                <img
                    src={icon.imageUrl}
                    alt={icon.title}
                    className="w-12 h-12 rounded-lg pb-0.5"
                />
                <p className="text-white text-sm">{icon.title}</p>
            </button>
       
    );

}

