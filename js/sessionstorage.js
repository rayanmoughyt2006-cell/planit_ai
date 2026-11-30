
export function SavesessionStorage(apikey){
    sessionStorage.setItem(apikey, JSON.stringify(apikey))
}
