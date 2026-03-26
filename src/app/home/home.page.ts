import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivro } from './acervo.interface';
import { IProduto } from './protudo.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

 livros: ILivro[] = [
  {
    isbn: "123",
    titulo: "Uma breve história do tempo",
    categoria: [
      { nome: "Científico" },
      { nome: "Romance" },
      { nome: "Terror" }
    ]
  },
  {
    isbn: "124",
    titulo: "Dom Casmurro",
    categoria: [{ nome: "Romance" }]
  },
  {
    isbn: "125",
    titulo: "O Senhor dos Anéis",
    categoria: [{ nome: "Fantasia" }]
  },
  {
    isbn: "126",
    titulo: "1984",
    categoria: [{ nome: "Ficção Científica" }]
  },
  {
    isbn: "127",
    titulo: "O Pequeno Príncipe",
    categoria: [{ nome: "Infantil" }]
  },
  {
    isbn: "128",
    titulo: "Drácula",
    categoria: [{ nome: "Terror" }]
  },
  {
    isbn: "129",
    titulo: "A Revolução dos Bichos",
    categoria: [{ nome: "Fábula" }]
  },
  {
    isbn: "130",
    titulo: "Harry Potter e a Pedra Filosofal",
    categoria: [{ nome: "Fantasia" }]
  },
  {
    isbn: "131",
    titulo: "O Código Da Vinci",
    categoria: [{ nome: "Suspense" }]
  },
  {
    isbn: "132",
    titulo: "A Menina que Roubava Livros",
    categoria: [{ nome: "Drama" }]
  },
  {
    isbn: "133",
    titulo: "Jogos Vorazes",
    categoria: [{ nome: "Distopia" }]
  },
  {
    isbn: "134",
    titulo: "Percy Jackson e o Ladrão de Raios",
    categoria: [{ nome: "Fantasia" }]
  },
  {
    isbn: "135",
    titulo: "O Hobbit",
    categoria: [{ nome: "Fantasia" }]
  },
  {
    isbn: "136",
    titulo: "It: A Coisa",
    categoria: [{ nome: "Terror" }]
  },
  {
    isbn: "137",
    titulo: "O Iluminado",
    categoria: [{ nome: "Terror" }]
  },
  {
    isbn: "138",
    titulo: "Orgulho e Preconceito",
    categoria: [{ nome: "Romance" }]
  },
  {
    isbn: "139",
    titulo: "Cem Anos de Solidão",
    categoria: [{ nome: "Realismo Mágico" }]
  },
  {
    isbn: "140",
    titulo: "O Alquimista",
    categoria: [{ nome: "Ficção" }]
  },
  {
    isbn: "141",
    titulo: "O Nome do Vento",
    categoria: [{ nome: "Fantasia" }]
  },
  {
    isbn: "142",
    titulo: "A Culpa é das Estrelas",
    categoria: [{ nome: "Romance" }]
  },
  {
    isbn: "143",
    titulo: "Maze Runner",
    categoria: [{ nome: "Distopia" }]
  }
];


  produtos: IProduto[] = [
  { codigo: "1", preco: "200", nome: "Blush", tipo: [{ nome1: "Maquiagem" }] },
  { codigo: "2", preco: "150", nome: "Base Líquida", tipo: [{ nome1: "Maquiagem" }] },
  { codigo: "3", preco: "80", nome: "Batom Matte", tipo: [{ nome1: "Maquiagem" }] },
  { codigo: "4", preco: "120", nome: "Máscara de Cílios", tipo: [{ nome1: "Maquiagem" }] },
  { codigo: "5", preco: "90", nome: "Delineador", tipo: [{ nome1: "Maquiagem" }] },
  { codigo: "6", preco: "250", nome: "Paleta de Sombras", tipo: [{ nome1: "Maquiagem" }] },
  { codigo: "7", preco: "300", nome: "Perfume Floral", tipo: [{ nome1: "Perfumaria" }] },
  { codigo: "8", preco: "220", nome: "Hidratante Facial", tipo: [{ nome1: "Skincare" }] },
  { codigo: "9", preco: "180", nome: "Protetor Solar", tipo: [{ nome1: "Skincare" }] },
  { codigo: "10", preco: "160", nome: "Gel de Limpeza", tipo: [{ nome1: "Skincare" }] },
  { codigo: "11", preco: "140", nome: "Tônico Facial", tipo: [{ nome1: "Skincare" }] },
  { codigo: "12", preco: "260", nome: "Sérum Vitamina C", tipo: [{ nome1: "Skincare" }] },
  { codigo: "13", preco: "110", nome: "Shampoo", tipo: [{ nome1: "Cabelos" }] },
  { codigo: "14", preco: "115", nome: "Condicionador", tipo: [{ nome1: "Cabelos" }] },
  { codigo: "15", preco: "130", nome: "Máscara Capilar", tipo: [{ nome1: "Cabelos" }] },
  { codigo: "16", preco: "170", nome: "Óleo Capilar", tipo: [{ nome1: "Cabelos" }] },
  { codigo: "17", preco: "210", nome: "Creme Corporal", tipo: [{ nome1: "Corpo" }] },
  { codigo: "18", preco: "190", nome: "Esfoliante Corporal", tipo: [{ nome1: "Corpo" }] },
  { codigo: "19", preco: "95", nome: "Desodorante", tipo: [{ nome1: "Higiene" }] },
  { codigo: "20", preco: "75", nome: "Sabonete Líquido", tipo: [{ nome1: "Higiene" }] }
];


}
