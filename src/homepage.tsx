import { useState, useEffect } from "react";

import axios from "axios";
import NewsCard from "./components/ui/newsCard";
import type { Article } from "./components/ui/newsCard";
import IconCard from "./components/ui/iconCard";
import SearchBox from "./components/ui/searchbox";
import googlelogo from "./assets/google.png";

import HomepageSheet from "./components/ui/homepageSheet";



export default function Homepage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [search, setSearch] = useState("");
  const [background,setBackground]=useState<string>("#3d022f")

  const engine = {
    logoUrl: googlelogo,
    name: "Google",
  };

  const icons = [
    { title: "Gmail", imageUrl: "https://cdn.simpleicons.org/gmail" },
    { title: "Github", imageUrl: "https://cdn.simpleicons.org/github" },
    { title: "ChatGpt", imageUrl: "https://cdn.simpleicons.org/openai" },
    { title: "Figma", imageUrl: "https://cdn.simpleicons.org/figma" },
    { title: "YouTube", imageUrl: "https://cdn.simpleicons.org/youtube" },
    { title: "Google Drive", imageUrl: "https://cdn.simpleicons.org/googledrive" },
    { title: "Discord", imageUrl: "https://cdn.simpleicons.org/discord" },
    { title: "Twitter", imageUrl: "https://cdn.simpleicons.org/x" },
  ];

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get("https://newsapi.org/v2/top-headlines", {
          params: { country: "us", apiKey: "781a0dae634949d6bd7d310309652636" },
        });

        const formattedArticles: Article[] = response.data.articles.map((item: any) => ({
          source: item.source || {},
          author: item.author || "",
          title: item.title || "",
          description: item.description || "",
          url: item.url || "",
          urlToImage: item.urlToImage || "fallbackImage.png",
          publishedAt: item.publishedAt || "",
          content: item.content || "",
        }));

        setArticles(formattedArticles);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchArticles();
  }, []);

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
   
          
            <div className="app flex flex-col justify-start items-center bg-[#3d022f] w-screen h-screen overflow-auto"
            style={{ backgroundImage: `url(${background})` }}
            >
              
              <div className="pl-7 w-full flex flex-row justify-start items-center gap-2.5 mt-5 mr-1">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a0/Firefox_logo%2C_2019.svg"
                  className="w-12 h-12"
                  alt="Firefox Logo"
                />
                <h1 className="text-white font-bold text-2xl">FireFox</h1>
              </div>

            
              <SearchBox engine={engine} onSearchChange={setSearch} />

            
              <div className="flex justify-center gap-12 flex-wrap my-[45px] mb-[65px] w-5/10">
                {icons.map((icon, index) => (
                  <IconCard key={index} icon={icon} />
                ))}
              </div>

            
              <div className="flex flex-row justify-center items-center flex-wrap gap-7.5 pb-5 w-4/5 max-w-[1200px]">
                {filteredArticles.map((article, index) => (
                  <NewsCard key={index} article={article} />
                ))}
                
              </div>
              <div >
                <HomepageSheet setBackground={setBackground} />
              </div>
              

            </div>
          
        
  

  );
}
