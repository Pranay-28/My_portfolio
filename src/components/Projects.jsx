import React from 'react';
import churn from '../assets/images/churn.jpg';
import fraud from '../assets/images/fraud.jpg';
import mlpipeline from '../assets/images/mlpipeline.png';
import powerbi from '../assets/images/dashboard.png'; // Using dashboard.png as placeholder for now

const ProjectCard = ({ title, description, tags, image, link, className, glitchColor }) => (
    <article className={`reveal active group bg-white border-4 border-black p-4 shadow-hard ${className}`}>
        <div className="bg-black border-2 border-black aspect-video relative overflow-hidden mb-6 group-hover:shadow-none transition-all">
            <img src={image} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="flex justify-between items-start">
            <div>
                <h3 className={`text-4xl font-black uppercase mb-2 group-hover:text-${glitchColor} transition-colors cursor-pointer`}>{title}</h3>
                <p className="font-mono text-sm mb-4 max-w-xs">{description}</p>
                <div className="flex gap-2 font-mono text-xs font-bold flex-wrap">
                    {tags.map((tag, i) => (
                        <span key={i} className="bg-neo-black text-white px-2 py-1">{tag}</span>
                    ))}
                </div>
            </div>
            <a href={link} target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-black bg-neo-green flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm">
                <i className="ri-arrow-right-up-line text-2xl"></i>
            </a>
        </div>
    </article>
);

const Projects = () => {
    const projects = [
        {
            title: "Fraud Detection Model",
            description:
                "Performed end-to-end EDA on transactional datasets, built preprocessing pipelines, and trained a Logistic Regression model achieving 94% accuracy with detailed evaluation metrics.",
            tags: [
                "Python",
                "Pandas",
                "NumPy",
                "Seaborn",
                "Scikit-learn",
                "EDA",
                "Logistic Regression",
            ],
            image: fraud,
            link: "https://github.com/Pranay-28/Fraud_detection_Model",
            glitchColor: "neo-purple",
        },
        {
            title: "Customer Churn Prediction",
            description:
                "Built churn prediction models with feature engineering, statistical EDA, and trained ML models like SVM and Random Forest achieving 90% accuracy.",
            tags: [
                "Python",
                "Scikit-learn",
                "Matplotlib",
                "Seaborn",
                "Random Forest",
                "SVM",
                "Feature Engineering",
            ],
            image: churn,
            link: "https://github.com/Pranay-28/Customer_Churn_Prediction",
            glitchColor: "neo-blue",
            className: "mt-0 md:mt-20",
        },
        {
            title: "End-to-End ML Pipeline",
            description:
                "Built production-ready ML pipelines with EDA, feature engineering, model validation, and deployed models on AWS Elastic Beanstalk for scalable inference.",
            tags: [
                "Python",
                "ML Pipeline",
                "Scikit-learn",
                "AWS",
                "Elastic Beanstalk",
                "Deployment",
                "Git",
            ],
            image: mlpipeline,
            link: "https://github.com/Pranay-28/MLProjects",
            glitchColor: "neo-pink",
        },
        {
            title: 'Customer Behavior Insights Dashboard',
            description:
                'Built an interactive Power BI dashboard with advanced user segmentation and revenue-based tier analysis to identify high-value users and uncover retention + monetization insights.',
            tags: [
                'Power BI',
                'DAX',
                'Calculated Columns',
                'User Segmentation',
                'Data Visualization',
                'Dashboard'
            ],
            image: powerbi,
            link: 'https://github.com/Pranay-28',
            glitchColor: 'neo-orange',
            className: 'mt-0 md:mt-20'
        },
    ];

    return (
        <section id="projects" className="py-24 bg-neo-yellow border-t-4 border-black px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl md:text-9xl font-black mb-16 uppercase tracking-tighter text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)] text-stroke-black">
                    Selected Works
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>

                <div className="text-center mt-24">
                    <a href="https://github.com/Pranay-28?tab=repositories"
                        className="inline-block bg-neo-black text-white px-12 py-5 font-bold font-mono text-xl hover:bg-neo-white hover:text-black border-4 border-black transition-all shadow-hard hover:shadow-none cursor-hover">
                        VIEW ALL REPOS ON GITHUB
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
