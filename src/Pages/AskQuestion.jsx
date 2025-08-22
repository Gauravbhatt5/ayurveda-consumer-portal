import React, { useState } from "react";

const AskQuestion = ({ isOpen, onClose, onSubmit }) => {
    const [visibility, setVisibility] = useState("Public");
    const [question, setQuestion] = useState("");
    const [description, setDescription] = useState("");
    const [attachments, setAttachments] = useState([]);

    if (!isOpen) return null;

    const handleFileChange = (e) => {
        setAttachments([...attachments, ...Array.from(e.target.files)]);
    };

    return (

        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(2px)",
                WebkitBackdropFilter: "blur(2px)",
            }}
        >

            <div className="bg-white rounded-2xl p-6 w-full max-w-md relative shadow-lg">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-6 text-3xl text-gray-400 hover:text-gray-700"
                >
                    ×
                </button>


                <h2 className="text-[1.7rem] font-semibold mb-8 text-[#222]">Ask Question</h2>


                <div className="flex items-center gap-4 mb-7">
                    <div className="w-11 h-11 rounded-full bg-green-600 flex justify-center items-center">
                        <span className="text-white font-bold text-xl">A</span>
                    </div>
                    <div className="flex absolute bottom-105">Profile</div>
                    <div>
                        <div className="font-semibold text-[#38714A] text-lg">Agnim Gupta</div>
                        <select
                            value={visibility}
                            onChange={e => setVisibility(e.target.value)}
                            className="border rounded px-2 py-1 text-gray-700 mt-1"
                        >
                            <option value="Public">Public</option>
                            <option value="Anonymous">Anonymous</option>
                        </select>
                    </div>
                    <button
                        className="ml-auto bg-[#3E7842] hover:bg-[#2e6533] transition text-white rounded-md px-8 py-3 text-lg font-semibold"
                        onClick={() => {
                            onSubmit({ question, description, attachments, visibility });
                            setQuestion("");
                            setDescription("");
                            setAttachments([]);
                            onClose();
                        }}
                    >
                        Ask
                    </button>
                </div>


                <form onSubmit={e => e.preventDefault()}>

                    <div className="mb-6">
                        <label className="block font-medium mb-2 text-[#222]">
                            Add Question <span className="text-red-400">*</span>
                        </label>
                        <div className="relative">
                            <textarea
                                className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:outline-green-700"
                                placeholder="Ask your question here"
                                maxLength={300}
                                value={question}
                                required
                                onChange={e => setQuestion(e.target.value)}
                                style={{ minHeight: 48 }}
                            />
                            <span className="absolute right-4 top-5 text-gray-400 text-xs">.max 50 words</span>
                        </div>
                    </div>


                    <div className="mb-6">
                        <label className="block font-medium mb-2 text-[#222]">Add Description</label>
                        <div className="relative">
                            <textarea
                                className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:outline-green-700"
                                placeholder="Add your description here"
                                maxLength={500}
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                style={{ minHeight: 60 }}
                            />
                            <span className="absolute right-4 top-5 text-gray-400 text-xs">.max 70 words</span>
                        </div>
                    </div>


                    <div>
                        <label className="block font-medium mb-2 text-[#222]">Attachments</label>
                        <div className="relative flex items-center rounded-xl border border-gray-300 p-3">
                            <input
                                type="file"
                                multiple
                                className="hidden"
                                id="attachments"
                                onChange={handleFileChange}
                            />
                            <span className="flex-1 text-gray-400">Add attachments</span>
                            <label htmlFor="attachments" className="flex gap-3 cursor-pointer pr-2">
                                <span className="text-2xl text-[#477948]">📹</span>
                                <span className="text-2xl text-[#477948]">🖼️</span>
                                <span className="text-2xl text-[#477948]">📷</span>
                            </label>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AskQuestion;
