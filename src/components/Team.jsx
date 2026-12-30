import './Team.css';
import Footer from './Footer';
import yogin from '../assets/team/yogin.png';
import samarth from '../assets/team/samarth.png';
import sujan from '../assets/team/sujan.png';
import vinyas from '../assets/team/vinyas.png';

const teamMembers = [
    {
        img: yogin,
        name: "Yogin Kumar",
        usn: "4MW22CS179",
        role: "Team Lead",
        description: "Tech enthusiast passionate about coding and development. Enjoys reading novels and following cricket during his free time.",
        // socials: [
        //     { icon: link, alt: "LinkedIn", url: "linkedin.com/in/yogin-kumar-9a7a6a372" },
        //     { icon: insta, alt: "Instagram", url: "https://instagram.com/vijay_netekal_287" },
        //     { icon: tweet, alt: "Twitter", url: "https://twitter.com/Netekal1Vijay" }
        // ]
    },
    {
        img: samarth,
        name: "Samarth",
        usn: "4MW22CS133",
        role: "Member",
        description: "Enthusiastic about competitive programming and AI. Enjoys exploring new tech trends and building side projects in Python and JavaScript.",
        // socials: [
        //     { icon: link, alt: "LinkedIn", url: "https://www.linkedin.com/in/samarthgs" },
        //     { icon: insta, alt: "Instagram", url: "https://instagram.com/samarth" },
        //     { icon: tweet, alt: "Twitter", url: "https://twitter.com/samarth" }
        // ]
    },
    {
        img: sujan,
        name: "Sujan Kumar K",
        usn: "4MW22CS164",
        role: "Member",
        description: "Full-stack web developer who enjoys working on MERN projects. Loves coding, designing user interfaces, and building projects.",
        // socials: [
        //     { icon: git, alt: "GitHub", url: "https://github.com/Suja2004" },
        //     { icon: link, alt: "LinkedIn", url: "https://www.linkedin.com/in/sujan-kumar-k164" },
        //     { icon: tweet, alt: "Twitter", url: "https://x.com/SujaK2004" }
        // ]
    },
    {
        img: vinyas,
        name: "Vinyas",
        usn: "4MW22CS183",
        role: "Member",
        description: " Web developer who enjoys working on MERN projects. Loves coding, designing UI&UX.",
        // socials: [
        //     { icon: link, alt: "LinkedIn", url: "linkedin.com/in/v1nyas" },
        //     { icon: insta, alt: "Instagram", url: "https://instagram.com/vinyas_24" },
        //     { icon: tweet, alt: "Twitter", url: "https://twitter.com/VINYAS_24" }
        // ]
    }
];


function Team() {
    return (
        <div className="relative min-h-screen bg-[#020409] text-white flex flex-col justify-between overflow-hidden pt-24">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(10,102,255,0.16),transparent_55%)] pointer-events-none" />

            <div className="relative z-10 text-center px-4">
                <div className="flex items-center justify-center gap-4 mb-2">
                    <span className="h-[2px] w-10 md:w-14 bg-gradient-to-r from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
                    <span className="text-sm sm:text-base font-medium tracking-wide text-gray-200">
                        Meet the Creators
                    </span>
                    <span className="h-[2px] w-10 md:w-14 bg-gradient-to-l from-transparent via-[#0A66FF] to-[#3898FF] rounded-full shadow-[0_0_10px_#0A66FF]" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold italic tracking-tight text-white">
                    Our <span className="text-[#0A66FF]">Team</span>
                </h1>
            </div>

            <div id='team' className='team section flex-1'>
                <div className="slider" style={{ "--quantity": teamMembers.length }}>
                    {teamMembers.map((member, index) => (
                        <div className="item" style={{ "--position": index + 1 }} key={member.usn}>
                            <div className="content">
                                <img src={member.img} alt={member.name} />
                                <h3>{member.name}</h3>
                                <p className="team-role">{member.role}</p>
                                <p className="team-college">SMVITM</p>
                                <div className="info">
                                    <p>{member.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Team;
