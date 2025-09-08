import { Button } from "@/components/ui/button";
import GridLayout from "./components/grid-layout/grid-layout";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const frameworks = [
    {
      name: "HTML5",
      icon: "/icons/html.webp",
    },
    {
      name: "CSS3",
      icon: "/icons/css.webp",
    },
    {
      name: "JavaScript",
      icon: "/icons/java.jpg",
    },
    {
      name: "TypeScript",
      icon: "/icons/ts.png",
    },
    {
      name: "React",
      icon: "/icons/react.jpg",
    },
    {
      name: "Angular",
      icon: "/icons/angular.png",
    },
    {
      name: "Next.js",
      icon: "/icons/next.webp",
    },
    {
      name: "Tailwind CSS",
      icon: "/icons/tailwind.png",
    },
    {
      name: "Redux",
      icon: "/icons/redux.png",
    },
  ];

  const tools = [
    {
      name: "Git",
      icon: "/icons/git.png",
    },
    {
      name: "GitHub",
      icon: "/icons/github.png",
    },
    {
      name: "VS Code",
      icon: "/icons/vscode.webp",
    },
    {
      name: "Figma",
      icon: "/icons/figma.png",
    },
    {
      name: "Postman",
      icon: "/icons/postman.webp",
    },
    {
      name: "NPM",
      icon: "/icons/npm.webp",
    },
    {
      name: "Yarn",
      icon: "/icons/yarn.webp",
    },
  ];

  const experiences = [
    {
      title: "INTERNSHIP",
      company: "Syntactics inc.",
      duration: "Nov. 2017 - Feb. 2018",
      description: [
        "Modified existing website to correct coding errors, upgrade interfaces and improve overall performance. Convert PSD to HTML to fully responsive wordpress website.",
      ],
    },
    {
      title: "Front-end Developer",
      company: "Hyperstacks, Inc. ",
      duration: "Jul. 2018 - May. 2022",
      description: [
        "Produced websites compatible with multiple browsers.",
        " Consulted with customers to gather requirements and discuss design choices. ",
        "Developed designs to meet specific requirements such as quick-loading sites with particular layouts.",
        "Designed and updated layouts to meet usability and performance requirements.",
        "Developed landing pages, dashboards and online applications using wordpress, Angular 4 and others.",
        "Completed full redesigns of existing websites to improve navigation, enhance visuals and strengthen search engine rankings.",
      ],
    },
    {
      title: "Front-end Developer",
      company: "Hypersense Software ",
      duration: "May. 2022 - Sep. 2025",
      description: [
        "Collaborated with a team to create responsive web applications using Angular and Next.js, enhancing user experience and engagement.",
        "Developed and maintained reusable code libraries for future use, reducing development time for new projects .",
        "Worked closely with designers to translate UI/UX wireframes into high- quality code, ensuring a seamless transition from design to implementation. ",
        "Participated in code reviews and contributed to team knowledge sharing, fostering a culture of continuous improvement and learning.",
      ],
    },
  ];

  return (
    <div className="container mx-auto h-full">
      <div className=" relative w-full h-full">
        <GridLayout />

        <div className="py-10 px-1 ">
          <div className="grid grid-cols-1 items-center md:grid-cols-2 w-full gap-10 md:h-180">
            <div>
              <Image
                src={"/jesie.png"}
                alt="profile picture"
                width={400}
                height={400}
                className="w-full h-auto "
              />
            </div>
            <div>
              <h1 className=" text-[72px] leading-5 font-bold text-slate-50">
                Hi, I&apos;m Jesie
              </h1>
              <h2 className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent text-[80px] font-extrabold">
                Frontend Dev.
              </h2>
              <p className="text-gray-400 mt-5 max-w-lg text-lg">
                I build fast, responsive, and user-friendly web applications
                with a focus on clean code, scalability, and great user
                experiences. sfsdfs
              </p>
              <Link href="/JesieCabanerosResume.pdf" target="_blank">
                <Button
                  variant="secondary"
                  size={"lg"}
                  className="mt-5 cursor-pointer"
                >
                  RESUME
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="px-6 pb-30">
          <h2 className="text-4xl font-bold text-slate-50 mt-10">About Me</h2>
          <p className="text-gray-400 mt-5 text-lg">
            I&apos;m a front-end developer with 6 years of experience building
            modern web applications using{" "}
            <span className="text-primary font-medium">React</span>,{" "}
            <span className="text-primary font-medium">Angular</span> and{" "}
            <span className="text-primary font-medium">Next.js</span>. I
            specialize in translating complex ideas into seamless digital
            experiences—balancing performance, accessibility, and design. When
            I&apos;m not coding, I&apos;m continuously learning new tools and
            best practices to stay ahead in the ever-evolving web ecosystem.
          </p>
        </div>

        <div className="px-6 pb-30">
          <h2 className="text-4xl font-bold text-slate-50 mt-10">MY STACK</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full gap-4  mt-10">
            <div className="">
              <h2 className="text-3xl font-bold text-slate-50">FRONTEND</h2>
            </div>
            <div className="col-span-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {frameworks.map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-row items-center gap-4"
                >
                  <Image
                    src={tool.icon}
                    alt={tool.name}
                    width={40}
                    height={40}
                    className="w-15 h-auto rounded-lg"
                  />
                  <span className="text-gray-400 text-2xl">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full gap-4  mt-10">
            <div className="">
              <h2 className="text-3xl font-bold text-slate-50">TOOLS</h2>
            </div>
            <div className="col-span-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-row items-center gap-4"
                >
                  <Image
                    src={tool.icon}
                    alt={tool.name}
                    width={40}
                    height={40}
                    className="w-15 h-auto rounded-lg"
                  />
                  <span className="text-gray-400 text-2xl">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6">
          <h2 className="text-4xl font-bold text-slate-50 mt-10">
            MY EXPERIENCE
          </h2>

          {experiences.map((experience) => (
            <div
              key={experience.company}
              className="mt-10 col-span-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              <div>
                <div className="flex flex-row items-center gap-4">
                  <div>
                    <p className="text-gray-100 text-2xl">{experience.title}</p>
                    <p className="text-gray-400 text-xl">
                      {experience.company}
                    </p>
                    <p className="text-gray-400 text-lg">
                      {experience.duration}
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-3">
                {experience.description.map((desc, index) => (
                  <p key={index} className="text-gray-400  text-lg mb-2">
                    {desc}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
