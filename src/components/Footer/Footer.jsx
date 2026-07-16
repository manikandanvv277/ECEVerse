import { Cpu, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-20 pb-10">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-16 xl:px-24">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Cpu className="text-cyan-400" size={42} />

              <h2 className="text-3xl font-bold">
                <span className="text-white">ECE</span>
                <span className="text-cyan-400">Verse</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-8">
              The all-in-one platform for Electronics and Communication
              Engineering students to learn, build projects, practice
              interviews and prepare for placements.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Platform
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Courses
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Roadmaps
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Virtual Lab
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                AI Assistant
              </li>

            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Resources
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Engineering Tools
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Placement Prep
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Projects
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Interview Questions
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold mb-6 text-white">
              Connect With Us
            </h3>

            <div className="flex gap-5">

              <FaGithub
                size={28}
                className="text-cyan-400 hover:text-white hover:scale-110 cursor-pointer transition duration-300"
              />

              <FaLinkedin
                size={28}
                className="text-cyan-400 hover:text-white hover:scale-110 cursor-pointer transition duration-300"
              />

              <Mail
                size={28}
                className="text-cyan-400 hover:text-white hover:scale-110 cursor-pointer transition duration-300"
              />

            </div>

            <p className="text-gray-400 mt-8 leading-7">
              Email:
              <br />
              support@eceverse.com
            </p>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © 2026 ECEVerse. All Rights Reserved.
          </p>

          <div className="flex gap-8 mt-5 md:mt-0 text-gray-500">

            <span className="hover:text-cyan-400 cursor-pointer transition">
              Privacy Policy
            </span>

            <span className="hover:text-cyan-400 cursor-pointer transition">
              Terms of Service
            </span>

            <span className="hover:text-cyan-400 cursor-pointer transition">
              Contact
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;