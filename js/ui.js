
export function popup() {
    const box = document.getElementById("popup")
    const close = document.getElementById("closeAI")
    const open = document.getElementById("openAI")
    open.addEventListener("click", () => {
        box.showModal();
        box.classList.add("block")
    });
    close.addEventListener("click", () => {
        box.classList.remove("popup");
        box.close();
    });
}


export function affchirespose() {
    const projet = document.createElement("div")
    const indexmain  =  document.getElementById("indexmain")
    projet.innerHTML = (`<div class="flex flex-col justify-between p-5 w-full max-w-[400px] min-h-[300px] md:h-[350px] bg-white rounded-[6px] shadow-lg shadow-white-900/30">
                    <div>
                        <p id="dachdescription" class="font-display font-extrabold"></p>
                    </div>
                    <div class="flex flex-wrap justify-between items-end gap-3">
                        <button id="btndelet" class="h-[40px] w-[120px] bg-white rounded-[6px] text-blue-700 font-display font-extrabold shadow-lg shadow-white-500/50 border-[2px] border-blue-700">
                            supprime
                        </button>
                        <a href="./kanban.html">
                            <button id="btnouvrir" class="h-[40px] w-[120px] bg-blue-700 rounded-[6px] text-white font-display font-extrabold shadow-lg shadow-blue-500/50">
                                ouvrir
                            </button>
                        </a>
                    </div>
                </div>`)
    projet.classList.add = ("grid", "grid-cols-1", "sm:grid-cols-2" ,"lg:grid-cols-3" ,"place-items-center" ,"gap-6" ,"md:gap-[30px]" "px-5" "md:px-10" "py-5")
    indexmain.appendChild(projet)
}   