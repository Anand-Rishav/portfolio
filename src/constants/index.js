import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        name: "Python",
        name: "css",
        type: "Programming Language",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
        name: "MySQL",
        type: "Programming Language",
    },
    {
        imageUrl:"https://image2url.com/images/1760549431539-77e4f529-bec5-4625-bc79-08ce74463691.svg",
        name: "Power BI",
        type: "Data Visualization",
    },
    {
        imageUrl: "https://image2url.com/images/1760548838396-2a9f1b8d-60e4-45fd-9550-2fcf41d33eae.svg",
        name: "Tableau",
        type: "Data Visualization",
    },
    {
        imageUrl: "https://image2url.com/images/1760548752235-4d018467-535d-43e8-9a2a-2b8c1775ac40.svg",
        name: "Excel",
        type: "Spreadsheet",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" ,
        name: "Pandas",
        type: "Python Library",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" ,
        name: "Numpy",
        type: "Python Library",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg" ,
        name: "Matplotlib",
        type: "Python Library",
    },
    {
        imageUrl: "https://image2url.com/images/1760549607228-d7c81ad1-dd58-4126-9ec2-1650f3d4ecdd.svg",
        name: "Seaborn",
        type: "Python Library",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
        name: "Scikit-Learn",
        type: "Machine Learning Library",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" ,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" ,
        name: "GitHub",
        type: "Version Control",
    },

    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg" ,
        name: "Jupyter Notebook",
        type: "Python Library",
    },
    {
        imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
        name: "VS Code",
        type: "Coding Tool",
    }
];

export const experiences = [
    {
        title: "Data Analyst Intern",
        company_name: "Unified Mentor Pvt. Ltd.",
        icon: "https://image2url.com/images/1760551146909-a9d29475-ed14-4585-a674-9d6518ad8e23.svg",
        iconBg: "#accbe1",
        date: "June 2025 - November 2025",
        points: [
            "Completed four end-to-end data analysis projects across healthcare, retail, mobile apps, and customer support.",
            "Drove data-driven business strategy by performing end-to-end statistical analysis, from advanced EDA to robust data preprocessing, to uncover key insights and enhance model performance.",
            "Delivered forecasting models, interactive Power BI dashboards, and classification reports that improved strategic planning in marketing, operations, and product development.",
            "Utilized Python, Power BI, Pandas, NumPy, Scikit-learn, Matplotlib, and Prophet to ensure reproducibility, scalability, and high-performance analytics.",
        ],
    },
    {
        title: "Data Visualization Intern",
        company_name: "Infosys Springboard",
        icon: "https://image2url.com/images/1760550641984-b078c4c8-6f67-47ff-bead-f1f87780a1fe.svg",
        iconBg: "#fff9f9ff",
        date: "August 2025 - October 2025",
        points: [
            "Led a cross-functional team of 15 members employing Agile methodologies to deliver data-driven insights.",
            "Collected and integrated large-scale datasets from UNWTO and other sources, improving reporting efficiency by 25%.",
            "Designed and implemented robust data cleaning and transformation pipelines, resolving 95% of missing values and inconsistencies.",
            "Built an interactive Power BI dashboard that provided travel insights and supported peak holiday season planning.",
            "Created a RAG based agent for any query, and embeded the dashboard into a React based web application.",
        ],
    },
   
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Anand-Rishav',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/anand-rishav/',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Global Travel and Tourism',
        description: 'Developed a platform for all tourism related query including dashboard for global tourism and travel, A RAG agent based web application.',
        link: 'https://github.com/Anand-Rishav/globetrends-showcase',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Customer Satisfaction Prediction',
        description: 'A machine learning project to predict customer satisfaction from historical survey data, leveraging an XGBoost model to provide actionable insights for improving customer experience.',
        link: 'https://github.com/Anand-Rishav/Unified-Cusomer-Satisfaction',
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Inventory Management System',
        description: 'A data-driven analysis of inventory levels, forecasting demand, and optimizing stock control to minimize carrying costs and prevent stockouts.',
        link: 'https://github.com/Anand-Rishav/Inventory-Management-System',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Healthcare Prediction',
        description: 'An analysis of donor history to identify the key predictors of repeat donations, providing data-driven insights to enhance marketing and retention strategies.',
        link: 'https://github.com/Anand-Rishav/Unified-Healthcare',
    },
];