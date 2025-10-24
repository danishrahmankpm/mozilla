import { Link } from "react-router-dom";

export interface Article {
  source:{}
  author:string
  title: string;
  description:string
  url:string
  urlToImage:string
  publishedAt: string
  content:string
};


interface NewsCardProps {
  article: Article;
};


export default function newsCard({ article }: NewsCardProps) {
  return (
    
  
    <button className="w-[60%] sm:w-[50%] md:w-[22.5%] min-w-[150px] bg-[#2b2a33] rounded-lg overflow-hidden text-left pb-2.5 flex flex-col cursor-pointer  hover:bg-[#3a3845]">
      <Link to={`/article/${article.title}`}
            state={{ article }}    // pass the whole article object
            >
        <div className="w-full h-48 overflow-hidden"> 
            <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-full object-cover"
            />
        </div>
        <div className="w-full h-25 overflow-auto">
            <p className="p-2.5 text-sm text-[#ddd]">{article.title}</p>
        </div>
        </Link>
    </button>
    



  );
}

