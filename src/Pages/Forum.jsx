import React, { useState } from "react";
import forumQuestions from "../Data/ForumData";
import AskQuestion from "./AskQuestion";


const ForumPage = () => {


    const [modalOpen, setModalOpen] = useState(false)

    const handleQuestionSubmit = (formData) => {
        alert("Submitted Question:\n" + formData.question + "\nDescription:\n" + formData.description);

    };

    return (
        <div className="bg-[#F6F8F4] min-h-screen py-8 px-4">
            <h2 className="text-center text-3xl font-semibold text-[#212121] mb-8">
                Find Discussions Related To Ayurveda Here
            </h2>

            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
                <div className="flex border-b mb-6">
                    <button className="text-green-800 font-semibold border-b-2 border-green-800 pb-2 px-6">
                        Questions
                    </button>
                    <button className="text-gray-400 font-semibold pb-2 px-6">Thoughts</button>
                    <div className="flex-1"></div>
                    <div className="flex items-center gap-3">
                        <div className="bg-green-200 w-8 h-8 rounded-full flex justify-center items-center font-bold text-green-800">P</div>
                        <button className="bg-green-800 text-white px-4 py-2 rounded font-semibold cursor-pointer hover:bg-green-700"
                            onClick={() => setModalOpen(true)}>Ask Question</button>
                    </div>
                </div>

                <AskQuestion
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onSubmit={handleQuestionSubmit}
                />

                {forumQuestions.map(({ id, user, time, question, details, replies, doctor, likes, saves }) => (
                    <div key={id} className="mb-10">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold">{user}</span>
                            <span className="text-xs text-gray-500">{time}</span>
                        </div>
                        <div className="text-green-800 font-semibold mb-1">Question: {question}</div>
                        <p className="text-gray-700 text-sm mb-2">{details}</p>
                        <div className="text-gray-500 text-sm mb-4">Replies · {replies} reply</div>
                        <div className="text-sm text-green-800 cursor-pointer mb-4 flex justify-end">
                            View All {replies - 1} Replies
                        </div>

                        <div className="bg-green-100 rounded-xl p-4 mb-3">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="bg-green-700 w-7 h-7 rounded-full flex justify-center items-center text-white font-bold text-xs">D</div>
                                <span className="font-semibold">{doctor.name}</span>
                                <span className="text-xs text-gray-500">{doctor.time}</span>
                            </div>
                            <p className="text-gray-700 text-sm">{doctor.answer}</p>
                            <div className="flex gap-6 text-green-800 mt-2 text-sm">
                                <span>💚 {doctor.likes}</span>
                                <span>💬 {doctor.comments}</span>
                            </div>
                        </div>

                        <div className="flex gap-8 text-gray-500 text-sm">
                            <span>{likes} Likes</span>
                            <span>{replies} Reply</span>
                            <span>{saves} Saves</span>
                        </div>
                    </div>
                ))}

                <button className="w-full flex justify-center mt-2 text-green-800 font-semibold gap-2">
                    Load More <span className="animate-bounce">⌄</span>
                </button>
            </div>
        </div>
    );
};

export default ForumPage;
