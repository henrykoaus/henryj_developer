
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { 
  Briefcase, GraduationCap, Linkedin, Github, Instagram, AtSign, 
  CodeXml, Palette, FileCode2, ServerCog, Database, GitFork, 
  PenTool, ExternalLink, Brain, AppWindow, Terminal, 
  ChevronDown, ChevronUp, Gem, Smartphone, Cloud, CloudCog, Server, 
  LayoutPanelTop, Store, LayoutGrid, ShoppingCart, ImageIcon as ImageIconLucide,
  NotebookText, ClipboardList, SearchCheck, TerminalSquare, 
  Waypoints, Blocks, Zap, Gauge, Rocket, MonitorSmartphone, Laptop, UploadCloud, HardDrive,
  Accessibility as AccessibilityIcon
} from 'lucide-react';

const projectData = [
  {
    title: 'Hina’s Pet Store',
    description: 'Shopify e-commerce website using Liquid, JSON templates, custom sections, and third-party app integrations for performance and usability.',
    projectUrl: 'https://hinaspetstore.com/',
    techStack: ['Shopify', 'Liquid', 'JSON templates', 'HTML', 'CSS', 'JavaScript', 'Shopify Apps'],
  },
  {
    title: 'DTWash (Door To Wash)',
    description: 'DoorToWash is a convenient laundry delivery service like laundry version of Uber/AirBnb thus it has customer side and service provider side, using Google Cloud Vision AI for photo recognition to tell about the clothes for the laundry including types and colours of the clothes.',
    projectUrl: 'https://dtwash-henry-46d72d94ed50.herokuapp.com/',
    techStack: ['Ruby on Rails', 'PostgreSQL', 'Google Cloud Vision AI', 'Bootstrap', 'Hotwire', 'Heroku', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Tripping Club',
    description: 'Currently developing a WordPress-based SaaS platform, focusing on custom functionality, scalable architecture, and a user-centred experience.',
    projectUrl: 'https://tripping.club/',
    techStack: ['WordPress', 'AWS EC2', 'Linux', 'Apache', 'MariaDB (MySQL)', 'PHP', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'R2re (Return To Restaurant)',
    description: 'R2:re (Return to Restaurant) is a platform that connects restaurant owners and customers, helping diners enjoy more meals at better value while boosting sales and customer loyalty for businesses. It supports small food businesses and revitalizes the dining market through smart rewards and engagement. Inspired by Australia’s Liven, R2:re drives innovation in Korea’s restaurant culture.',
    projectUrl: '#', 
    appStoreUrl: 'https://apps.apple.com/au/app/알투레/id6483616989', 
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.r2rekorea.r2re&pcampaignid=web_share', 
    techStack: ['Dart', 'Flutter', 'Google Cloud Platform', 'Firebase', 'Node.js', 'Express.js'],
  },
  {
    title: 'R2re Owner',
    description: "R2reOwner is the companion app for R2:re (Return to Restaurant), designed specifically for restaurant owners and managers. It provides tools to manage listings, track customer engagement, redeem rewards, and analyze business performance, empowering them to optimize their operations and grow their customer base through the R2:re platform.",
    projectUrl: '#',
    appStoreUrl: 'https://apps.apple.com/au/app/알투레사장님/id6497567753', 
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.r2rekorea.r2reowner&pcampaignid=web_share',
    techStack: ['Dart', 'Flutter', 'Google Cloud Platform', 'Firebase', 'Node.js', 'Express.js'],
  },
];

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategoryData {
  title: string;
  skills: SkillItem[];
}

const skillsDataCategorized: SkillCategoryData[] = [
  {
    title: "Languages & Frameworks",
    skills: [
      { name: "HTML", icon: <CodeXml className="w-10 h-10" /> },
      { name: "CSS/SCSS", icon: <Palette className="w-10 h-10" /> },
      { name: "JavaScript", icon: <FileCode2 className="w-10 h-10" /> },
      { name: "TypeScript", icon: <FileCode2 className="w-10 h-10" /> },
      { name: "React", icon: <AppWindow className="w-10 h-10" /> },
      { name: "Next.js", icon: <AppWindow className="w-10 h-10" /> },
      { name: "Node.js", icon: <ServerCog className="w-10 h-10" /> },
      { name: "Express.js", icon: <ServerCog className="w-10 h-10" /> },
      { name: "Ruby", icon: <Gem className="w-10 h-10" /> },
      { name: "Ruby on Rails", icon: <Gem className="w-10 h-10" /> },
      { name: "PHP", icon: <FileCode2 className="w-10 h-10" /> },
      { name: "SQL", icon: <Database className="w-10 h-10" /> },
      { name: "Dart", icon: <Smartphone className="w-10 h-10" /> },
      { name: "Flutter", icon: <Smartphone className="w-10 h-10" /> },
      { name: "jQuery", icon: <FileCode2 className="w-10 h-10" /> },
      { name: "TailwindCSS", icon: <Palette className="w-10 h-10" /> },
      { name: "Liquid", icon: <FileCode2 className="w-10 h-10" /> },
    ]
  },
  {
    title: "Development Tools & Platforms",
    skills: [
      { name: "Git", icon: <GitFork className="w-10 h-10" /> },
      { name: "GitHub", icon: <Github className="w-10 h-10" /> },
      { name: "Firebase", icon: <Cloud className="w-10 h-10" /> },
      { name: "Google Cloud Platform", icon: <CloudCog className="w-10 h-10" /> },
      { name: "AWS (EC2)", icon: <CloudCog className="w-10 h-10" /> },
      { name: "Heroku", icon: <UploadCloud className="w-10 h-10" /> },
      { name: "Apache", icon: <Server className="w-10 h-10" /> },
      { name: "Termius", icon: <Terminal className="w-10 h-10" /> },
      { name: "FileZilla", icon: <UploadCloud className="w-10 h-10" /> },
      { name: "Sequel Pro", icon: <Database className="w-10 h-10" /> },
      { name: "App Store Deployment", icon: <Store className="w-10 h-10" /> },
      { name: "Google Play Deployment", icon: <Store className="w-10 h-10" /> },
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MariaDB (MySQL)", icon: <Database className="w-10 h-10" /> },
      { name: "PostgreSQL", icon: <Database className="w-10 h-10" /> },
      { name: "SQLite", icon: <HardDrive className="w-10 h-10" /> },
    ]
  },
  {
    title: "CMS & E-commerce",
    skills: [
      { name: "WordPress", icon: <LayoutPanelTop className="w-10 h-10" /> },
      { name: "Shopify", icon: <ShoppingCart className="w-10 h-10" /> },
    ]
  }
];

const socialLinks = [
  { name: 'LinkedIn', icon: <Linkedin className="w-8 h-8" />, url: 'https://www.linkedin.com/in/henry-jung-10017129b/' },
  { name: 'GitHub', icon: <Github className="w-8 h-8" />, url: 'https://github.com/henrykoaus' },
  { name: 'Threads', icon: <AtSign className="w-8 h-8" />, url: 'https://www.threads.com/@tripnomad210' }, 
  { name: 'Instagram', icon: <Instagram className="w-8 h-8" />, url: 'https://www.instagram.com/tripnomad210/' },
];

interface ExperienceItem {
  title: string;
  company: string;
  employmentType: string;
  dates: string;
  duration: string;
  location: string;
  workplaceType: string;
  details: string[];
}

const experienceData: ExperienceItem[] = [
  {
    title: "Software Developer",
    company: "Kotai Australia",
    employmentType: "Freelance",
    dates: "Apr 2025 - Aug 2025",
    duration: "5 mos",
    location: "Melbourne, Victoria, Australia",
    workplaceType: "Remote",
    details: [
      "Designed, built, and maintained responsive, scalable websites to deliver seamless user experiences across devices.",
      "Integrated third-party APIs (including AI solutions) to expand functionality and enhance engagement.",
      "Optimised performance, accessibility, and SEO, resulting in improved visibility and higher user retention.",
      "Automated WordPress blog posting workflows, reducing manual effort and enabling marketing and affiliate growth.",
      "Customised CMS-driven platforms (WordPress) to align with client requirements and business goals."
    ]
  },
  {
    title: "Disability Justice Coordinator",
    company: "Victorian Department of Families, Fairness & Housing",
    employmentType: "Full-time",
    dates: "Aug 2024 - Jan 2025",
    duration: "6 mos",
    location: "Fitzroy, Victoria, Australia",
    workplaceType: "Hybrid",
    details: [
        "Provided advocacy and coordinated forensic disability support for individuals with disabilities involved in the criminal justice system.",
        "Conducted complex assessments, developed justice-based plans, and facilitated access to appropriate services to reduce recidivism and enhance community safety.",
        "Supported clients in understanding legal processes, including bail, parole, and court proceedings.",
        "Liaised with the National Disability Insurance Agency (NDIA) and other service providers to maximise client access to essential support.",
        "Prepared reports and recommendations for courts and tribunals, including the Magistrates’ and County Courts.",
        "Collaborated with law enforcement, legal professionals, and disability support services to ensure holistic client care and compliance with legal requirements."
    ]
  },
  {
    title: "Software Developer",
    company: "R2reKorea",
    employmentType: "Freelance",
    dates: "May 2023 - Jul 2024",
    duration: "1 yr 3 mos",
    location: "South Korea",
    workplaceType: "Remote",
    details: [
        "Planned and designed projects from the ground up, aligning technical feasibility with client goals to deliver tailored, high-quality solutions.",
        "Developed, tested, and deployed web and mobile applications, ensuring reliable performance and seamless user experiences.",
        "Wrote clean, maintainable code and implemented updates to keep applications secure, scalable, and aligned with evolving technologies.",
        "Troubleshot technical issues with persistence and analytical thinking, turning challenges into opportunities for innovation and learning."
    ]
  },
  {
    title: "Local Area Coordinator",
    company: "Latrobe Community Health Service",
    employmentType: "Full-time",
    dates: "May 2021 - Apr 2023",
    duration: "2 yrs",
    location: "Melbourne, Victoria, Australia",
    workplaceType: "On-site",
    details: [
        "Facilitated service coordination, ensuring clients received tailored support to achieve their goals.",
        "Developed strong problem-solving skills by analysing client needs and identifying effective solutions.",
        "Strengthened interpersonal and communication abilities through direct client engagement and collaboration with multidisciplinary teams.",
        "Managed customer inquiries and complaints, providing solutions that empowered clients and improved service quality.",
        "Maintained detailed records of client progress, demonstrating organisation and analytical skills to track long-term improvements.",
        "Worked cross-functionally with professionals to develop and refine support plans, improving overall service efficiency."
    ]
  },
  {
    title: "Mental Health Practitioner",
    company: "Mind Australia",
    employmentType: "Part-time",
    dates: "Nov 2020 - Mar 2022",
    duration: "1 yr 5 mos",
    location: "Melbourne, Victoria, Australia",
    workplaceType: "On-site",
    details: [
        "Led individual and group programs, utilising leadership and adaptability to ensure client participation and success.",
        "Conducted risk assessments and incident reporting, applying analytical skills to maintain safety and efficiency.",
        "Documented client progress, developing structured approaches to tracking improvements and refining strategies.",
        "Collaborated with allied health professionals, enhancing teamwork and knowledge-sharing to provide effective solutions.",
        "Engaged in continuous professional development, staying up-to-date with best practices in care and support services."
    ]
  },
  {
    title: "Aircraft Engine Maintenance Engineer",
    company: "Republic of Korea Air Force",
    employmentType: "Full-time",
    dates: "Mar 2010 - Feb 2017",
    duration: "7 yrs",
    location: "Chungju-si, South Korea",
    workplaceType: "On-site",
    details: [
        "Read and analysed technical manuals to execute precise, error-free aircraft engine maintenance.",
        "Developed strong problem-solving abilities through troubleshooting engine malfunctions, following structured diagnostic procedures.",
        "Worked within a high-stakes, detail-oriented environment where precision and efficiency were critical.",
        "Collaborated in teams to repair and maintain engines and QA, ensuring quality control through rigorous double-checking and process adherence.",
        "Participated in team meetings to exchange insights and refine technical expertise, fostering continuous learning."
    ]
  }
];


interface EducationItem {
  dates: string;
  degree: string;
  institution: string;
  location: string;
}

const educationData: EducationItem[] = [
  {
    dates: "Jan 2025 – Apr 2025",
    degree: "Full Stack Web Development with AI features Bootcamp",
    institution: "Le Wagon",
    location: "Australia"
  },
  {
    dates: "Jun 2018 – Aug 2020",
    degree: "Master’s degree, Social Work",
    institution: "Flinders University",
    location: "South Australia"
  },
  {
    dates: "Mar 2014 - Aug 2016",
    degree: "Master’s degree, Public Administration",
    institution: "Yonsei University",
    location: "South Korea"
  },
  {
    dates: "Aug 2011 - Aug 2013",
    degree: "Bachelor’s degree, Computer Science",
    institution: "National Institute for Lifelong Education",
    location: "South Korea"
  }
];

export default function HomePage() {
  const [activeAboutTab, setActiveAboutTab] = useState<'experience' | 'education'>('experience');
  const [isExperienceExpanded, setIsExperienceExpanded] = useState(false);
  const [areAllSkillsShown, setAreAllSkillsShown] = useState(false);
  const initialVisibleSkillCategories = 1; 
  const [showTechStack, setShowTechStack] = useState<Record<number, boolean>>({});
  const [isAboutMeExpanded, setIsAboutMeExpanded] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState<Record<number, boolean>>({});

  const toggleDescriptionExpansion = (index: number) => {
    setIsDescriptionExpanded(prevState => ({
      ...prevState,
      [index]: !prevState[index]
    }));
  };
  
  const toggleTechStackVisibility = (index: number) => {
    setShowTechStack(prevState => ({
      ...prevState,
      [index]: !prevState[index]
    }));
  };

  const SkillCard = ({ name, icon }: SkillItem) => (
    <div className="flex flex-col items-center p-4 bg-card rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
      <div className="p-3 mb-3 rounded-full bg-accent/10 text-accent">
        {icon}
      </div>
      <span className="text-sm font-medium text-center text-foreground">{name}</span>
    </div>
  );
  
  const SkillCategoryDisplay = ({ title, skills }: SkillCategoryData) => (
    <div className="mb-12">
      <h3 className="text-2xl font-semibold text-primary mb-6 text-center">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skills.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </div>
  );

  const ExperienceEntry = ({ experience }: { experience: ExperienceItem }) => (
    <div className="mb-8"> 
      <h4 className="text-lg font-semibold text-primary">{experience.title}</h4>
      <p className="text-md font-medium text-foreground/90">{experience.company} · {experience.employmentType}</p>
      <p className="text-sm text-muted-foreground">{experience.dates} · {experience.duration}</p>
      <p className="text-sm text-muted-foreground mb-2">{experience.location} · {experience.workplaceType}</p>
      <div className="text-foreground/80 space-y-3 mt-4"> 
        {experience.details.map((detail, i) => (
          <p key={i} className="leading-relaxed">{detail}</p> 
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Hero and About Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-3xl mx-auto bg-card p-8 rounded-xl shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
              <div className="flex-shrink-0">
                <Image
                  src="/profile-image.png"
                  alt="Henry Jung profile picture"
                  width={180}
                  height={200}
                  className="rounded-full shadow-lg object-cover"
                  style={{ width: 180, height: 200 }}
                  priority
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-4xl font-bold text-primary mb-2">Henry Jung</h1>
                <div className="text-md text-muted-foreground max-w-sm mb-4 space-y-1">
                  <p>Always learning, Always moving</p>
                  <p>Sports lover - tennis, hiking, running, and soccer</p>
                  <p>Enjoy cooking and travelling</p>
                  <p>Geek about IKEA furniture builds 🤓</p>
                </div>
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/#contact">Contact me</Link>
                </Button>
              </div>
            </div>
            
            <div className="text-lg text-foreground leading-relaxed text-left space-y-6 mb-8">
              <p>
                Welcome! I’m Henry, a software developer who enjoys building clean, functional applications and continuously improving how technology solves real-world problems. I’m passionate about creating thoughtful, efficient digital experiences that genuinely make life easier.
              </p>
              <p>
                My background is intentionally diverse, spanning engineering, human services, and technology. I began my career as an Aircraft Engine Maintenance Engineer in the Air Force, where I developed discipline, precision, and strong problem-solving skills in high-stakes environments. I later worked in mental health and disability services, strengthening my analytical thinking, communication, and collaboration skills while supporting people with complex needs.
              </p>
              <p>
                Also, I’m an excellent team player who thrives in supportive, collaborative environments as I perform at my best when learning from others, sharing ideas, and growing together. So, feel free to contact and let's chat, mingle and grow together!
              </p>
              
              <Button 
                onClick={() => setIsAboutMeExpanded(!isAboutMeExpanded)} 
                variant="outline" 
                className="w-full mt-4 mb-4"
              >
                {isAboutMeExpanded ? 'See Less' : 'See More'}
                {isAboutMeExpanded ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
              </Button>

              {isAboutMeExpanded && (
                <>
                  <p>
                    Recently working as a freelance software developer, I design and deploy scalable web and mobile applications, integrate APIs (including AI-powered solutions), and build efficient, user-focused platforms. My work spans CMS-driven websites (WordPress, Shopify), performance optimisation, and hybrid mobile apps, always with an emphasis on usability, scalability, and long-term value.
                  </p>
                  <p>
                    I thrive at the intersection of technology and real-world problem-solving, bringing adaptability, precision, and a client-focused mindset to every project. I’m excited to contribute to teams that value collaboration, innovation, and meaningful impact.
                  </p>
                </>
              )}
            </div>
            <div className="flex justify-center space-x-4 mb-8">
              <Button
                onClick={() => setActiveAboutTab('experience')}
                variant={activeAboutTab === 'experience' ? 'default' : 'outline'}
                className="gap-2"
              >
                <Briefcase /> Experience
              </Button>
              <Button
                onClick={() => setActiveAboutTab('education')}
                variant={activeAboutTab === 'education' ? 'default' : 'outline'}
                className="gap-2"
              >
                <GraduationCap /> Education & Certs
              </Button>
            </div>

            {activeAboutTab === 'experience' && (
              <div className="text-left space-y-6 p-6 bg-secondary/50 rounded-lg">
                <h3 className="text-xl font-semibold text-primary mb-6">Professional Experience</h3>
                {experienceData.slice(0, 1).map((exp, index) => (
                  <ExperienceEntry key={index} experience={exp} />
                ))}
                
                {experienceData.length > 1 && (
                  <Button 
                    onClick={() => setIsExperienceExpanded(!isExperienceExpanded)} 
                    variant="outline" 
                    className="w-full mt-4"
                  >
                    {isExperienceExpanded ? 'See Less' : 'See More'}
                    {isExperienceExpanded ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
                  </Button>
                )}

                {isExperienceExpanded && experienceData.slice(1).map((exp, index) => (
                  <ExperienceEntry key={index + 1} experience={exp} />
                ))}
              </div>
            )}

            {activeAboutTab === 'education' && (
              <div className="text-left space-y-6 p-6 bg-secondary/50 rounded-lg">
                <h3 className="text-xl font-semibold text-primary mb-4">Education & Certifications</h3>
                {educationData.map((edu, index) => (
                  <div key={index} className="mb-4">
                    <h4 className="text-lg font-medium text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.dates}</p>
                    <p className="text-foreground/80 mt-1">{edu.institution}, {edu.location}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center bg-secondary">
         <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl font-bold text-primary text-center mb-16">My Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projectData.map((project, index) => {
                const isExpanded = isDescriptionExpanded[index];
                const needsTruncation = project.description.length > 150;
                const truncatedDescription = needsTruncation ? `${project.description.substring(0, 150)}...` : project.description;

                return (
                <Card key={index} className="flex flex-col overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 rounded-xl">
                    <CardContent className="flex-grow p-6 space-y-3 pt-6">
                    <CardTitle className="text-xl text-primary">{project.title}</CardTitle>
                    <CardDescription className="text-foreground/80 text-sm leading-relaxed">
                        {isExpanded ? project.description : truncatedDescription}
                    </CardDescription>
                    {needsTruncation && (
                        <Button
                        variant="link"
                        className="text-accent p-0 h-auto text-sm"
                        onClick={() => toggleDescriptionExpansion(index)}
                        >
                        {isExpanded ? 'See less' : 'See more'}
                        </Button>
                    )}
                    <div className="pt-2">
                        <div className="flex items-center justify-between mb-1">
                            <h4 className="text-xs font-semibold text-muted-foreground">TECH STACK:</h4>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleTechStackVisibility(index)}
                                className="p-1 h-fit text-muted-foreground hover:text-accent"
                                aria-expanded={!!showTechStack[index]}
                                aria-controls={`tech-stack-${index}`}
                            >
                                {showTechStack[index] ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                <span className="sr-only">{showTechStack[index] ? 'Hide' : 'Show'} tech stack</span>
                            </Button>
                        </div>
                        {showTechStack[index] && (
                            <div id={`tech-stack-${index}`} className="flex flex-wrap gap-1.5">
                            {project.techStack.map(tech => (
                                <span key={tech} className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full">{tech}</span>
                            ))}
                            </div>
                        )}
                    </div>
                    </CardContent>
                    <CardFooter className="p-6 bg-card/50 dark:bg-card/20">
                    {(project as any).appStoreUrl || (project as any).googlePlayUrl ? (
                        <div className="flex flex-col sm:flex-row w-full gap-2">
                        {(project as any).appStoreUrl && (project as any).appStoreUrl !== '#' && (
                            <Button asChild variant="default" className="flex-1 gap-2">
                            <Link href={(project as any).appStoreUrl} target="_blank" rel="noopener noreferrer">
                                <Store className="w-4 h-4" /> App Store
                            </Link>
                            </Button>
                        )}
                        {(project as any).googlePlayUrl && (project as any).googlePlayUrl !== '#' && (
                            <Button asChild variant="default" className="flex-1 gap-2">
                            <Link href={(project as any).googlePlayUrl} target="_blank" rel="noopener noreferrer">
                                <Store className="w-4 h-4" /> Google Play
                            </Link>
                            </Button>
                        )}
                        {(!((project as any).appStoreUrl && (project as any).appStoreUrl !== '#') && 
                            !((project as any).googlePlayUrl && (project as any).googlePlayUrl !== '#')) &&
                            project.projectUrl && project.projectUrl !== '#' && (
                            <Button asChild variant="default" className="w-full gap-2">
                                <Link href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                                View Project <ExternalLink className="w-4 h-4" />
                                </Link>
                            </Button>
                        )}
                        {(!((project as any).appStoreUrl && (project as any).appStoreUrl !== '#') && 
                            !((project as any).googlePlayUrl && (project as any).googlePlayUrl !== '#')) &&
                            !(project.projectUrl && project.projectUrl !== '#') && (
                            <p className="text-sm text-muted-foreground w-full text-center">More details soon.</p>
                        )}
                        </div>
                    ) : (
                        project.projectUrl && project.projectUrl !== '#' ? (
                        <Button asChild variant="default" className="w-full gap-2">
                            <Link href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                            View Project <ExternalLink className="w-4 h-4" />
                            </Link>
                        </Button>
                        ) : (
                        <p className="text-sm text-muted-foreground w-full text-center">More details soon.</p>
                        )
                    )}
                    </CardFooter>
                </Card>
                )
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center bg-background">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl font-bold text-primary text-center mb-16">Skills &amp; Tech Stack</h2>
          <div className="max-w-5xl mx-auto">
            {skillsDataCategorized.slice(0, initialVisibleSkillCategories).map((category) => (
              <SkillCategoryDisplay key={category.title} title={category.title} skills={category.skills} />
            ))}

            {skillsDataCategorized.length > initialVisibleSkillCategories && (
              <Button
                onClick={() => setAreAllSkillsShown(!areAllSkillsShown)}
                variant="outline"
                className="w-full mt-0 mb-8" 
              >
                {areAllSkillsShown ? 'See Less' : 'See More'}
                {areAllSkillsShown ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
              </Button>
            )}

            {areAllSkillsShown && skillsDataCategorized.slice(initialVisibleSkillCategories).map((category) => (
              <SkillCategoryDisplay key={category.title} title={category.title} skills={category.skills} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center bg-secondary">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl font-bold text-primary text-center mb-16">Get In Touch</h2>
          <p className="text-lg text-foreground max-w-xl mx-auto mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of something amazing.
            Feel free to reach out!
          </p>
          <div className="bg-card p-8 rounded-xl shadow-xl max-w-md mx-auto">
            <div className="mb-8">
              <p className="text-foreground">
                The best way to reach me is via email at: <a href="mailto:henrykor210@gmail.com" className="text-accent hover:underline font-medium">henrykor210@gmail.com</a>
              </p>
            </div>
            
            <h3 className="text-xl font-semibold text-primary mb-4">Connect with me:</h3>
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`My ${social.name} profile`}
                  className="text-foreground hover:text-accent transition-colors duration-300 p-2 rounded-full hover:bg-accent/10"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

    
