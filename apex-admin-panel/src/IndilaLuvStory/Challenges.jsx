import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import AddChallengeModal from "./AddChallengeModal"
import ConfirmModal from "./ConfirmModal"
import server from '../../host.js';


export default function Challenges() {

    const [ challengesData, setChallengesData ] = useState([])
    const navigate = useNavigate()
    const containerRef = useRef(null)
    const [showAddModal, setShowAddModal] = useState(false)
    const [showConfirmModal, setShowConfirmModal] = useState(false)
    const [challengeToDelete, setChallengeToDelete] = useState(null)
    const { eventName } = useParams();

    const listChallenges = async () => {
        const response = await fetch(`${server.url}/api/dataArena`);
    
        if (!response.ok) {
            throw new Error("Failed to fetch Challenges");
        }
    
        const data = await response.json();
        console.log("Data from challenges to List: ", data);
        

        const filteredData = data.data?.filter(item => item.eventName === eventName) || [];
        console.log("Data after filtered: ", filteredData);

        // Sort filtered data
        const sortedChallenges = filteredData.sort((a, b) => {
            const levelA = a.challengeLevel ? parseInt(a.challengeLevel.replace('level', ''), 10) : Infinity;
            const levelB = b.challengeLevel ? parseInt(b.challengeLevel.replace('level', ''), 10) : Infinity;
            return levelA - levelB;
        });

        setChallengesData(sortedChallenges);
    };
    

    useEffect(() => {

        listChallenges()

    },[])

    // write a scroll listener to keep scrollling when the users add the challenge beyound hight of the page
    useEffect(() => {

        if(containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight
        }

    }, [challengesData])

    // removing challenge logic here
    const handleDelete = async (id) => {

        const response = await fetch(`${server.url}/api/dataArena/${id}`, {
            method: "DELETE",
        })

        if(response.ok) {
            setChallengesData((prev) => prev.filter((challenge) => challenge._id !== id));
            setShowConfirmModal(false)
        } else {
            console.error("failed to delet challenge")
        }
    } 


    //challenge creating logic here
    const handleAdd = async (title, eventName) => {

        const response = await fetch(`${server.url}/api/dataArenaAdd`, {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({title, eventName})
        })

        if(response.ok) {

            const result = await response.json()
            setChallengesData((prev) => [...prev, result.data])
            setShowAddModal(false)

        } else {
            console.error('failed to add Challenge')
        }

    }

    const navi = (id) => {
        navigate(`/arena/${id}`)
    }
    
    const handleRemoveClick = (id) => {
        setChallengeToDelete(id)
        setShowConfirmModal(true)
    }

    return <div ref={containerRef} className="flex flex-col p-4 h-screen overflow-y-auto">
        {/* <h1 className="mt-4 font-semibold text-4xl font-['jost'] underline">Hi, Sibi Krishna</h1> */}
        <h1 className="mt-4 font-semibold text-2xl font-['jost'] uppercase">LIST OF CHALLENGES : {eventName}</h1>
           
        <div>
            <button
                onClick={() => navigate('/')}
                className="mt-4 inline-flex items-center mx-auto font-regular text-lg font-['jost'] p-4 border hover:rounded text-center shadow-lg transition-all ease-in-out duration-300 hover:shadow-2xl cursor-pointer hover:bg-gray-900 hover:text-white"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="feather feather-arrow-left inline-block mr-2"
                >
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M15 12H9"></path>
                    <path d="M12 15l-3-3 3-3"></path>
                </svg>

                Back To Events
            </button>
        </div>



            
            {challengesData.length > 0 ? (
                challengesData.map((challenge, index) => {
                    return (
                        <div
                        key={challenge._id || index}
                        onClick={() =>  navi(challenge._id)}
                        className=" flex max-sm:flex-col items-center max-sm:items-start gap-4 transform transition-all duration-300 ease-in-out"
                        >
                            <div
                                className="challenge-list-container mt-4 w-full p-4 border font-['jost'] hover:rounded cursor-pointer flex gap-4 items-center transition-all ease-in-out duration-300 hover:shadow-[5px_5px_0_rgba(0,0,0,1)]"
                            >
                            <div className="font-medium text-lg">
                                {challenge.challengeLevel ? `${challenge.challengeLevel} :` : "Not assigned yet :"}
                            </div>                                
                            <div>{challenge.title}</div>
                            </div>
                                                        <div 
                              onClick={(e) => {
                                e.stopPropagation()
                                handleRemoveClick(challenge._id)
                              }} 
                              className="mt-4 p-4 border hover:rounded cursor-pointer font-['jost']  text-lg flex-grow shadow-lg transition-all ease-in-out duration-300 hover:shadow-2xl hover:bg-red-500 hover:text-white">Remove</div>  
                        </div>
                    )
                })
            ) : (
                <p className="mt-4 text-gray-500">No challenges available.</p>
            )}
            <div onClick={() => setShowAddModal(true)} className="mt-4 font-regular text-lg font-['jost'] p-4 border hover:rounded text-center shadow-lg transition-all ease-in-out duration-300 hover:shadow-2xl cursor-pointer hover:bg-indigo-600 hover:text-white">Add Challenge</div>
        
        {showAddModal && (
            <AddChallengeModal
            isOpen={showAddModal}
            onClose={() => setShowAddModal(false)}
            onAdd={handleAdd}
            eventName={eventName}
        />
        )}

        {showConfirmModal && (
            <ConfirmModal 
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={() => handleDelete(challengeToDelete)}
            />
        )}
    
    </div>
}