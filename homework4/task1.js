class FetchClient{
    name= 'fetch';
    async get(url){
        const response = await fetch(url);

        if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
    }
}

class XhrClient{
    name= 'xhr';
    get(url){
        return new Promise((resolve,reject)=>{
            const xhr = new XMLHttpRequest();
            xhr.open('Get',url);
            xhr.responseType = 'json';
            xhr.onload = () => {
            if (xhr.status < 200 || xhr.status >= 300) {
                reject(new Error(`HTTP ${xhr.status}`));
                return;
            }

            resolve(xhr.response);
            };

            xhr.onerror = () => reject(new Error('Ошибка сети'));
            xhr.send();
        });
    }
}

class RequestController{
    constructor(client,baseUrl){
        this._client = client;
        this._baseUrl = baseUrl;
    }

    get(url){
        return this._client.get(url);
    }

    async showNews(){
        try{
            const ids = await this.get(`${this._baseUrl}/topstories.json`);
            console.log(`[${this._client.name}] Список ID`, ids); 
        }
        catch(error){
            console.log(`[${this._client.name}]`, error);
        }
        
    }


}

const baseUrl = 'https://hacker-news.firebaseio.com/v0';

const fetchClient = new FetchClient();
const xhrClient = new XhrClient();

const fetchController = new RequestController(fetchClient,baseUrl);
const xhrController = new RequestController(xhrClient,baseUrl);

fetchController.showNews();
xhrController.showNews();