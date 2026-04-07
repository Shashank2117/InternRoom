import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ProfilePage = () => {

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        image: ''
    });

    const [skills, setSkills] = useState([]);
    const [newSkill, setNewSkill] = useState('');
    const [resume, setResume] = useState(null);

    // LOAD DATA FROM LOCAL STORAGE
    useEffect(() => {
        const savedProfile = JSON.parse(localStorage.getItem('profile'));
        const savedSkills = JSON.parse(localStorage.getItem('skills'));
        const savedResume = JSON.parse(localStorage.getItem('resume'));

        if (savedProfile) setProfile(savedProfile);
        if (savedSkills) setSkills(savedSkills);
        if (savedResume) setResume(savedResume);
    }, []);

    // HANDLE INPUT CHANGE
    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    // SAVE DATA
    const handleSave = () => {
        localStorage.setItem('profile', JSON.stringify(profile));
        localStorage.setItem('skills', JSON.stringify(skills));
        localStorage.setItem('resume', JSON.stringify(resume));

        alert("Profile saved successfully!");
    };

    // ADD SKILL
    const addSkill = () => {
        if (newSkill.trim() && !skills.includes(newSkill)) {
            setSkills([...skills, newSkill]);
            setNewSkill('');
        }
    };

    // IMAGE UPLOAD
    const handleImageUpload = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile({
                    ...profile,
                    image: reader.result
                });
            };
            reader.readAsDataURL(file);
        }
    };

    //resume upload
    const handleResumeUpload = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const resumeData = {
                    name: file.name,
                    file: reader.result
                };
                setResume(resumeData);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-10 pb-12">
            <div className="max-w-5xl mx-auto px-6">

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

                    <h1 className="text-4xl mb-8 font-bold">My Profile</h1>

                    <div className="grid md:grid-cols-3 gap-8">

                        {/* LEFT PROFILE */}
                        <div className="bg-white p-6 rounded-xl shadow text-center">

                            <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                                {profile.image ? (
                                    <img src={profile.image} alt="profile" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl text-black font-bold">
                                        {profile.name ? profile.name[0] : 'U'}
                                    </span>
                                )}
                            </div>

                            <h2 className="text-2xl font-bold">{profile.name || 'Your Name'}</h2><br />
                            <p className="text-gray-600">{profile.email || 'your@email.com'}</p>
                            <p className="text-gray-500 text-sm">{profile.phone}</p>
                            <p className="text-gray-500 text-sm">{profile.location}</p><br />

                            <label className="mt-4 block cursor-pointer bg-purple-100 text-purple-600 py-2 rounded-lg">
                                Upload Photo
                                <input type="file" hidden onChange={handleImageUpload} />
                            </label>
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="md:col-span-2 space-y-6">

                            {/* PERSONAL INFO */}
                            <div className="bg-white p-6 rounded-xl shadow">
                                <h3 className="text-xl font-bold mb-4">Personal Info</h3>

                                <div className="grid md:grid-cols-2 gap-4">

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Full Name"
                                        value={profile.name}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        value={profile.email}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    />

                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    />

                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="Location"
                                        value={profile.location}
                                        onChange={handleChange}
                                        className="border p-2 rounded"
                                    />
                                </div>
                            </div>

                            {/* SKILLS */}
                            <div className="bg-white p-6 rounded-xl shadow">
                                <h3 className="text-xl font-bold mb-4">Skills</h3>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {skills.map((skill, idx) => (
                                        <span key={idx} className="bg-purple-100 px-3 py-1 rounded">
                                            {skill}
                                            <button
                                                onClick={() => setSkills(skills.filter(s => s !== skill))}
                                                className="ml-2 text-red-500"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-2">
                                    <input
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        placeholder="Add skill"
                                        className="border p-2 rounded flex-1"
                                    />
                                    <button onClick={addSkill} className="bg-purple-600 text-white px-4 rounded">
                                        Add
                                    </button>
                                </div>
                            </div>



                            {/* RESUME UPLOAD */}
                            {/* RESUME SECTION */}
                            <div className="bg-white p-6 rounded-xl shadow">
                                <h3 className="text-xl font-bold mb-4">Resume</h3>

                                <label className="block cursor-pointer bg-purple-100 text-purple-600 py-2 px-4 rounded-lg text-center">
                                    Upload Resume
                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        hidden
                                        onChange={handleResumeUpload}
                                    />
                                </label>

                                {resume && (
                                    <div className="mt-4 p-3 bg-gray-100 rounded-lg flex justify-between items-center">
                                        <span className="text-sm">{resume.name}</span>

                                        <a
                                            href={resume.file}
                                            download={resume.name}
                                            className="text-blue-600 text-sm underline"
                                        >
                                            Download
                                        </a>
                                    </div>
                                )}
                            </div>

                            {/* SAVE BUTTON */}
                            <button
                                onClick={handleSave}
                                className="w-full py-3 bg-purple-600 text-white rounded-lg"
                            >
                                Save Changes
                            </button>

                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProfilePage;