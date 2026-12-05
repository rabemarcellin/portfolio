import { SiExpress, SiMongodb, SiMysql, SiPostgresql, SiPython, SiTypescript } from "react-icons/si";
import { FaCss3Alt, FaGit, FaGithub, FaHtml5, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import { DiScrum } from "react-icons/di";

export const getCodeDemos = async () => {
    return [
      {
        id: 0,
        title: "demo-crudredux-title",
        icons: ["si-javascript", "si-redux"],
        illustration: "/images/landing-page/skills/redux-example.svg",
        code: `\`\`\`tsx
      import { useSelector, useDispatch } from "react-redux";
      import { addItem, removeItem } from "./itemsSlice";
      
      export function ItemList() {
        const items = useSelector((state) => state.items.list);
        const dispatch = useDispatch();
      
        function onAdd() {
          dispatch(addItem({ id: crypto.randomUUID(), name: "Nouvel item" }));
        }
      
        return (
          <section>
            <button type="button" onClick={onAdd}>Ajouter</button>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  {item.name}
                  <button type="button" onClick={() => dispatch(removeItem(item.id))}>
                    Supprimer
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      }
      \`\`\`
      `,
      },
      {
        id: 1,
        title: "demo-reactrouter-title",
        icons: ["si-javascript", "fa-react"],
        illustration: "/images/landing-page/skills/react-router-example.svg",
        code: `\`\`\`tsx
      import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";
      
      function Product() {
        const { id } = useParams();
        return <h1>Produit {id}</h1>;
      }
      
      export function App() {
        return (
          <BrowserRouter>
            <nav>
              <Link to="/">Accueil</Link>
              <Link to="/produits/42">Produit 42</Link>
            </nav>
            <Routes>
              <Route path="/" element={<h1>Accueil</h1>} />
              <Route path="/produits/:id" element={<Product />} />
            </Routes>
          </BrowserRouter>
        );
      }
      \`\`\`
      `,
      },
    ]
}

export const getTopSkills = async () => {
    return [
        {
          label: ["Team work", "Gestion de projet"],
          title: "Scrum - Agile",
          metadata: 'Scrum, Agile',
          details: [
            "Utilise la Méthologie Scrum pour la répartition des tâches et la gestion de projet, en rélation avec les Product Owner et le Scrum Master.",
          ]
        },
          {
            label: ["Site vitrine", "Plateforme"],
            title: "React - Typescript",
            metadata: 'Javascript, Redux, Tailwind CSS',
            details: [
              "Développement d'applications web (usage régulier) en adoptant un projet React(avec ou sans TypeScript) sous vite.",
              "Gestion des états globaux avec Redux.",
              "Utilisation de React Router pour la navigation entre les pages.",
              "Styliser avec Tailwind CSS.",
              "Gestion de l'authentification(access token et refresh token) avec axios et JWT.",
            ]
          },
         
          {
            label: ["Api Rest", "Api GraphQL", "Backend"],
            title: "NodeJS - Express",
            metadata: 'Express, BDD Relationnelle, BDD NoSQL',
            details: [
              "Manipulation des base des données Relationnelle(mysql) et BDD NoSQL(mongoDB).",
              "Ayant des compétences dans la gestion des streams.",
              "Création d'API avec Express.",
            ]
          },
    
          {
            label: ["Bot Facebook Messenger"],
            title: "Python - Ampalibe",
            metadata: 'Ampalibe',
            details: [
              "Création d'un bot Facebook Messenger en utilisant le framework Ampalibe.",
            ]
          },
      ]
}

export const getAllStacks = async () => {
    return [
        {
          icon: <FaHtml5 />,
          label: "HTML",
        },
        {
          icon: <FaCss3Alt />,
          label: "CSS",
        },
        {
          icon: <FaJs />,
          label: "Javascript",
        },
        {
          icon: <SiTypescript />,
          label: "Typescript",
        },
        {
          icon: <SiPython />,
          label: "Python",
        },
        {
          icon: <FaReact />,
          label: "React",
        },
        {
          icon: <FaReact />,
          label: "React Native",
        },
        {
          icon: <FaNodeJs />,
          label: "NodeJS",
        },
        {
          icon: <SiExpress />,
          label: "Express",
        },
        {
          icon: <SiMongodb />,
          label: "MongoDB",
        },
        {
          icon: <SiMysql />,
          label: "MySQL",
        },
        {
          icon: <SiPostgresql />,
          label: "PostgreSQL",
        },
        {
          icon: <FaGit />,
          label: "Git",
        },
        {
          icon: <FaGithub />,
          label: "GitHub",
        },
        {
          icon: <DiScrum />,
          label: "Scrum",
        },
        {
          icon: <DiScrum />,
          label: "Agile",
        },
      ]
}