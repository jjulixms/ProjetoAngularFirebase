import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livros.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

livros: Livro = [
{
isbn: '124',
titulo: 'O universo numa casca de noz',
sinopse: 'Exploração fascinante sobre física teórica.',
data_lançamento: '01/01/2001',
paginas: '216',

autor: 
[{nome: 'Stephen Hawking', email:'hawking@hotmail.com'}],

categoria: 
[{ nome: 'Cientifico'}],

editora:
{ nome:'Erica', email:'editora@hotmail.com'}
},

{
isbn: '125',
titulo: 'Cosmos',
sinopse: 'Uma viagem pelo universo e pela ciência.',
data_lançamento: '01/01/1980',
paginas: '365',

autor: 
[{nome: 'Carl Sagan', email:'sagan@hotmail.com'}],

categoria: 
[{ nome: 'Astronomia'}],

editora:
{ nome:'Companhia das Letras', email:'contato@cdl.com'}
},

{
isbn: '126',
titulo: 'A teoria de tudo',
sinopse: 'Uma visão clara sobre o universo.',
data_lançamento: '01/01/2002',
paginas: '180',

autor: 
[{nome: 'Stephen Hawking', email:'hawking@hotmail.com'}],

categoria: 
[{ nome: 'Cientifico'}],

editora:
{ nome:'Intrinseca', email:'contato@intrinseca.com'}
},

{
isbn: '127',
titulo: 'O gene egoísta',
sinopse: 'Uma nova perspectiva sobre evolução.',
data_lançamento: '01/01/1976',
paginas: '224',

autor: 
[{nome: 'Richard Dawkins', email:'dawkins@hotmail.com'}],

categoria: 
[{ nome: 'Biologia'}],

editora:
{ nome:'Companhia das Letras', email:'contato@cdl.com'}
},

{
isbn: '128',
titulo: 'Sapiens',
sinopse: 'Uma breve história da humanidade.',
data_lançamento: '01/01/2011',
paginas: '443',

autor: 
[{nome: 'Yuval Noah Harari', email:'harari@hotmail.com'}],

categoria: 
[{ nome: 'Historia'}],

editora:
{ nome:'L&PM', email:'contato@lpm.com'}
},

{
isbn: '129',
titulo: 'Homo Deus',
sinopse: 'O futuro da humanidade.',
data_lançamento: '01/01/2015',
paginas: '450',

autor: 
[{nome: 'Yuval Noah Harari', email:'harari@hotmail.com'}],

categoria: 
[{ nome: 'Filosofia'}],

editora:
{ nome:'L&PM', email:'contato@lpm.com'}
},

{
isbn: '130',
titulo: '21 lições para o século 21',
sinopse: 'Reflexões sobre o presente e futuro.',
data_lançamento: '01/01/2018',
paginas: '432',

autor: 
[{nome: 'Yuval Noah Harari', email:'harari@hotmail.com'}],

categoria: 
[{ nome: 'Atualidades'}],

editora:
{ nome:'L&PM', email:'contato@lpm.com'}
},

{
isbn: '131',
titulo: 'O andar do bêbado',
sinopse: 'Como o acaso influencia nossas vidas.',
data_lançamento: '01/01/2008',
paginas: '272',

autor: 
[{nome: 'Leonard Mlodinow', email:'mlodinow@hotmail.com'}],

categoria: 
[{ nome: 'Ciencia'}],

editora:
{ nome:'Zahar', email:'contato@zahar.com'}
},

{
isbn: '132',
titulo: 'Breves respostas para grandes questões',
sinopse: 'Reflexões finais de Hawking.',
data_lançamento: '01/01/2018',
paginas: '256',

autor: 
[{nome: 'Stephen Hawking', email:'hawking@hotmail.com'}],

categoria: 
[{ nome: 'Cientifico'}],

editora:
{ nome:'Intrinseca', email:'contato@intrinseca.com'}
},

{
isbn: '133',
titulo: 'O código Da Vinci',
sinopse: 'Mistério envolvendo arte e religião.',
data_lançamento: '01/01/2003',
paginas: '454',

autor: 
[{nome: 'Dan Brown', email:'danbrown@hotmail.com'}],

categoria: 
[{ nome: 'Ficcao'}],

editora:
{ nome:'Arqueiro', email:'contato@arqueiro.com'}
}

]
}
