import { useEffect, useRef, useState } from "react"
import AccordionItem from "./AccordionItem"
import { useNavigate, useParams } from "react-router-dom"
import ConfirmModal from "./ConfirmModal"
import ContentAlert from "./ContentAlert"
import SuccessModal from "./SucessModal"
import SameContentModal from "./SameContentModal"
import DifficultyModal from "./DiffcultyModal"
import ChallengeLevelModal from "./ChallengeLevelModal"
import DockerUpload from "../Components/docker/DockerUpload"
import server from '../../host.js';
import CategoryModal from "../Components/CategoryModal/CategoryModal.jsx"



export default function Chorus() {

    const [arenadata, setArenaData] = useState(null)
    const navigate = useNavigate()
    const { arenaId } = useParams()
    const [updatedData, setUpdateData] = useState(null)

    //diffculty Modal show 
    const [ showDiffcultyModal, setDiffcultyModal] = useState(false)
    const [ diffculty, setDiffculty] = useState(null)

    //challengeModal
    const [showChallengeModa, setShowChallengeModal] = useState(false)

    //sucess modal 
    const [ sucessModalOpen, setSucessModalOpen ] = useState(false)


    //modal state 
    const [ isContentModalOpen, setIsContentModalOpen ] = useState(false)
    const [ contentModalType, setContentModalType] = useState("")

    //so all we have to do is the get the arenaId thats so simple we can get that arenaId very simple
    const [ selectedAccordionId, setSelectedAccordionId ] = useState(null)
    
    //then we should have the state to check whether the modal is openned or not 
    const [ isModalOpen, setIsModalOpen ] = useState(false)

    //states for the category
    const [ showCategoryModal, setShowCategoryModal ] = useState(false)

    //so lets write those memebers of function to archive the confirm function
    //first wee need the openModal

    const openModal = (accordionId) => { //we can get the accordionId from the down return mapped area
        setSelectedAccordionId(accordionId)
        setIsModalOpen(true)
    }

    //then now if the modal we closed by click at no then it will set those value to nulll so it wont do anything
    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedAccordionId(null)
    }


    //update the flag fetch api here
    const updateFlag = async (itemId, accordionId, newFlag) => {

    const response = await fetch(`${server.url}/api/update-flag/${itemId}/${accordionId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ newFlag })
    })

    if (!response.ok) {
        throw new Error("Failed to update flag")
    }

    if (!newFlag) {
        alert("Flag Cannot be Empty")
    } else {

        const { data: updatedArenaData } = await response.json()
    
        // update the state with the updated arenaData, including the new accordion item
        setArenaData(updatedArenaData)
    }

    }

    // the logic here is to add the additinonal Accordion by clicking at the adding
    const addAccordion = async () => {
        
        const response = await fetch(`${server.url}/api/addAccordion/${arenaId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                accordTitle: "New Accordion Item",
                flag: "Dynamic",
                type: ""
            }),
        })
    
        if (!response.ok) {
            console.error("Failed to add accordion")
            return
        }

        // setIsDynamic(false)
    
        const { data: updatedArenaData } = await response.json()
    
        // update the state with the updated arenaData, including the new accordion item
        setArenaData(updatedArenaData)
}



    //here i write a logic for to remove the selected accordion
    const removeAccordion = async (arenaId, accordionId) => {

        const response = await fetch(`${server.url}/api/removeAccordion/${arenaId}/${accordionId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })

        const data = await response.json()

        if(response.ok) {
            setArenaData((prevData) => ({
                ...prevData,
                accordion: prevData.accordion.filter(item => item._id !== accordionId)
            }))
        }
    }
    
    // so now here we are gonna put the handleConfim to execute the confirmModal
    const handleConfirm = () => {
        removeAccordion(arenadata._id, selectedAccordionId)
        closeModal()
    }

    //refetch data when the user click handlesubmit
    const [refetchData, setRefetchData] = useState(false)

    // from this area we are fetching the full data from the arenaData
    useEffect(() => {
        fetch(`${server.url}/api/arenaData/${arenaId}`)
            .then((res) => res.json())
            .then((result) => {
                console.log("Arena Data: ", result.data);
                setArenaData(result.data)
                setRefetchData(false)
            })
    },[arenaId, refetchData])
    

    //we have the issue that text is while editing the re-render which resets the caret position and make it feel like the text is reversing
    const titleRef = useRef(null)
    const descriptionRef = useRef(null)
    const [avatar, setAvatar] = useState(null)
    const [ sameContentModalOpen, setSameContentModalOpen ] = useState(false)
    const [ sameContentModalType, setSameContentModalType ] = useState(false)
    const [preview, setPreview] = useState(null)

    //preview image
    const handleFileChange = (e) => {
        const file = e.target.files[0]

        if(file) {
            setAvatar(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    // function to edited upload avatar title description
    const handleSubmit = async e => {
        
        e.preventDefault()

        const title = titleRef.current?.innerText.trim()
        const description = descriptionRef.current?.innerText.trim()

        //the compare with databse title and description 
        const currentTitle = arenadata?.title?.trim()
        const currentDescription = arenadata?.description?.trim()

        //edge case to prevent same content from the db and same content as the current Content
        if (title === currentTitle && description === currentDescription && !preview) {
            setSameContentModalOpen(true);
            setSameContentModalType("BothSame");
            return;
        }
    
        // When title is empty
        if (!title.trim()) {
            setSameContentModalOpen(true);
            setSameContentModalType("TitleEmpty");
            return;
        }
    
        // When description is empty
        if (!description.trim()) {
            setSameContentModalOpen(true);
            setSameContentModalType('DescriptionEmpty');
            return;
        }

        const formData = new FormData()
        formData.append('title', title)
        formData.append('description', description)
        
        if(avatar) formData.append('avatar', avatar)

        const response = await fetch(`${server.url}/api/updateContentData/${arenaId}`, {
            method: 'PUT',
            body: formData
        })

        const data = await response.json()
        setUpdateData(data)

        if(response.ok) {
            setSucessModalOpen(true)
            setRefetchData(true)
            setPreview(null)
        }
    }

    if (!arenadata) {
    return <div>Loading...</div>;
    }


   
    return (
        <div className="absoulte top-0 left-0 w-full h-screen bg-[#303841] text-white ">
            <div className="w-full bg-white flex flex-col">
                <div className="body-content px-[100px] py-[45px] w-full bg-[#253C49] flex max-sm:flex-wrap gap-[44px] items-center justify-between">
                    <div className="flex flex-row items-center justify-start min-2xl:flex-row max-sm:flex-col gap-[100px]">

                    {/* contentedit avatar starts here */}
                        <div className="w-[150px] h-[150px] bg-cyan-500 rounded-full flex-shrink-0 relative">
                            <input
                                type="file"
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <div className="w-full h-full bg-cyan-500 rounded-full flex items-center justify-center text-white text-sm">
                                {arenadata ? (
                                    <img 
                                        src={preview ? preview : `${server.url}${arenadata.avatar}`} 
                                        alt={preview ? "" : ""} 
                                        className="w-full h-full object-cover rounded-full" 
                                    />
                                ) : (
                                    "Choose File"
                                )}
                            </div>
                        </div>
                    {/* contentedit avatar starts here */}
                    
                    
                    <div className="flex flex-col">
                       
                        {/* contentn edititable title starts here */}
                        <div
                        ref={titleRef} 
                        contentEditable
                        suppressContentEditableWarning={true}

                        // onInput={handleTitleChange}
                        className="text-white text-2xl font-semibold leading-normal mb-[25px] bg-yellow-500/10"
                        >{arenadata?.title || "Loading..."}</div>
                        {/* contentn edititable title starts here */}
                        
                        {/* contentn edititable title starts here */}
                        <div
                        ref={descriptionRef} 
                        contentEditable
                        suppressContentEditableWarning={true}

                        // onInput={handleDescriptionChange}
                        className="text-white text-[19px] font-semibold leading-7 bg-yellow-500/10"
                        >{arenadata?.description || "Loading..." }</div>
                        {/* contentn edititable title ends here */}

                    </div>
                    </div>

                    <div className="flex flex-col flex-nowrap gap-4 sm:items-center sm:flex-wrap">
                    
                        <button 
                            onClick={handleSubmit}
                            className="hover:bg-yellow-400 whitespace-nowrap text-white px-4 py-4 hover:text-black cursor-pointer border border-black self-center md:self-start rounded hover:shadow-[5px_5px_0_rgba(0,0,0,1)] transition-shadow"
                            >
                            Apply Changes
                            </button>


                            {/* docker file ui starts here */}
                            <DockerUpload arenadata={arenadata} arenaId={arenaId} setRefetchData={setRefetchData} />

                            <p className="font-['jost'] text-center ">*Upload Docker File</p>
                            {/* docker file ui ends here */}

                    </div>



                </div>
                
                {/* accordion container Starts here */}
            <div className="accordianContainer px-[45px] py-[20px] w-full bg-[#313A43] flex flex-col">

                {/*  accordion holder starts here */}
                <div className="accordio-holder flex flex-col w-full px-[25px] py-[25px] gap-4 bg-[#37424F] rounded-sm"> 
                    {arenadata?.accordion?.length > 0 ? (
                        arenadata?.accordion?.map((item) => 
                        {   
                            return (
                                // Change this in your AccordionItem component
                                <AccordionItem
                                flagPlaceholder={item.flag}
                                updateFlag={(flagValue) => updateFlag(arenadata._id,item._id, flagValue)}
                                onRemove={() => openModal(item._id)}
                                itemId={item._id} // Use _id instead of id 👈
                                key={item._id} // Simplify key
                                title={item.accordTitle}
                                arenaId={arenaId}
                                />
                                )
                        })
                    ) : (
                        <p>There are no accordion...</p>
                    )}


                    <div className="w-full flex justify-end gap-4">
                        <div 
                        onClick={addAccordion} 
                        className="px-6 py-3 bg-indigo-600 rounded-sm cursor-pointer hover:text-white transition-shadow hover:shadow-[5px_5px_0_rgba(0,0,0,1)]"
                        >
                        Add Accordion
                        </div>
                    </div>

                </div>
                {/*  accordion holder ends here */}
            <div className="flex space-x-2 items-center mt-2 justify-center overflow-hidden max-sm:flex-col">
                <button onClick={() => setDiffcultyModal(true)} className="px-4 py-3 bg-yellow-500 font-['jost'] cursor-pointer rounded border-black text-center hover:shadow-[5px_5px_0_rgba(0,0,0,1)] transition-shadow">Choose a Diffculty</button>
                <span>Difficulty: {arenadata?.difficulty || 'Not available'}</span>
                <button  onClick={() => setShowChallengeModal(true)} className="px-4 py-3 ml-3 bg-indigo-500 font-['jost'] cursor-pointer rounded border-black text-center hover:shadow-[5px_5px_0_rgba(0,0,0,1)] transition-shadow">Choose a Level</button>
                <span>Level: {arenadata?.challengeLevel || 'Not available'}</span>
                <button  onClick={() => setShowCategoryModal(true)} className="px-4 py-3 ml-3 bg-rose-500 font-['jost'] cursor-pointer rounded border-black text-center hover:shadow-[5px_5px_0_rgba(0,0,0,1)] transition-shadow">Choose a Category</button>
                <span>Category: {arenadata?.category || 'Not available'}</span>
                
            </div>
            
            <div onClick={() => navigate(`/challenges/${arenadata.eventName}`)} className="px-6 mt-4 py-3 text-white font-['jost'] cursor-pointer bg-red-600 border border-red-500 text-center rounded hover:shadow-[5px_5px_0_rgba(0,0,0,1)] transition-shadow">Go Back To Challenges</div>
                
            </div>
            {/* accordion container ends here */}
            
            </div>

                    {/* so finally here we are gonna instance the confirmModal and its function starts here */}
                    
                        <ConfirmModal 
                            isOpen={isModalOpen}
                            onClose={closeModal}
                            onConfirm={handleConfirm}
                        />

                    {/* so finally here we are gonna instance the confirmModal and its function ends here */}

                    {/* Contentn editbale alert starts here */}

                    <ContentAlert 
                        isOpen={isContentModalOpen} 
                        onClose={() => setIsContentModalOpen(false)} 
                        type={contentModalType} 
                        />

                    {/* Contentn editbale alert starts here */}

                    {/* Success modal starts here */}

                        <SuccessModal isOpen={sucessModalOpen} onClose={() => setSucessModalOpen(false)} />
                    
                    {/* Success modal ends here */}

                    {/* Same content modal over here starts */}
                        <SameContentModal isOpen={sameContentModalOpen} onClose={() => setSameContentModalOpen(false)} type={sameContentModalType} /> 
                    {/* Same content modal over here ends */}

                    {/* Diffulty Model is over here start */}
                    <DifficultyModal  
                        isOpen={showDiffcultyModal}
                        onClose={() => setDiffcultyModal(false)} // only closes modal
                        arenaId={arenaId} // sets the chosen difficulty
                        setRefetchData={setRefetchData}
                    />

                    {/* Diffulty Model is over here ends */}

                    {/* Show Challenge Level Modal starts here  */}

                    <ChallengeLevelModal 
                        isOpen={showChallengeModa}
                        onClose={() => setShowChallengeModal(false)}
                        challengeId={arenaId}
                        setRefetched={setRefetchData}
                        eventName={arenadata?.eventName}
                    />

                    {/* Show Challenge Level Modal Ends here  */}


                    {/* to show the category modal starts here */}
                        {showCategoryModal && (
                        <CategoryModal
                            challengeId={arenadata?._id}
                            currentCategory={arenadata?.category}
                            onClose={() => setShowCategoryModal(false)}
                            onSuccess={() => {
                            setShowCategoryModal(false);
                            // refresh data here if needed
                            }}
                        />
                        )}
                        {/* To show the category moda ends here */}

        </div>
    )
}
