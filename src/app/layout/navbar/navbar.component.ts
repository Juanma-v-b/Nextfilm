import { Component, effect, ElementRef, HostListener, OnInit, signal, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CarteleraService } from '../../services/cartelera/cartelera.service';

//Interfaz Menu
interface MenuLinks {
  name: string;
  route: string;
}

@Component({
  selector: 'navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit{

  isSearchFocused: boolean = false;
  isScrolled: boolean = false;
  isHomePage: boolean = false;
  isCarteleraPage: boolean = false;
  isMenuMobile: boolean = false;
  isMenuMobileEdit: boolean = false;

  @ViewChild('searchInput') searchInput!: ElementRef;


  links: MenuLinks[] = [
    { name: 'Inicio', route: '' },
    { name: 'Series', route: 'series' },
    { name: 'Peliculas', route: 'peliculas' },
    { name: 'Mi lista', route: 'milista' },
  ];

    // Fotos de perfil
    get profileIconsUrl() {
      return [
        {
          id: 1,
          category: 'black mirror',
          url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgoqx_prm82Prn0VP-WCe994kjBi2798OnZw&s',
        },
        {
          id: 2,
          category: 'default icon',
          url: 'https://i.pinimg.com/474x/30/db/47/30db479e1558c3ed46b4ed23b3cd98ae.jpg',
        },
        {
          id: 3,
          category: 'dandadan',
          url: 'https://i.pinimg.com/736x/12/72/22/127222171a638757f3118ad91b3cca53.jpg',
        },
        {
          id: 4,
          category: 'bojack horseman',
          url: 'https://i.pinimg.com/736x/fe/c7/f2/fec7f2bbf5efbcd03917934ecd04e959.jpg',
        },
        {
          id: 5,
          category: 'hora de aventuras',
          url: 'https://i.pinimg.com/736x/ff/47/d0/ff47d0fce517f0552c1cf02d0cd3ba77.jpg',
        },
        {
          id: 6,
          category: 'hora de aventuras',
          url: 'https://i.pinimg.com/736x/9e/56/db/9e56dbbd674bcefbb3b3b5156ddb224b.jpg',
        },
        {
          id: 7,
          category: 'hora de aventuras',
          url: 'https://i.pinimg.com/736x/c3/10/b6/c310b6c69f107e6cfdd71ff02bf714aa.jpg',
        },
        {
          id: 8,
          category: 'stranger things',
          url: 'https://i.pinimg.com/736x/2d/53/11/2d53112ccd85722c78661d5a129cb093.jpg',
        },
      ]
    }

    // iconSelectedUrl: string | null = this.profileIconsUrl[0].url || null;
    iconSelectedUrl: string | null = '../../../assets/avatar.png';
    isAvatarOnHover: boolean = false;
    isAvatarCollectionOpen: boolean = false;

  // public logginSignalEffect = effect(() => {
  //   this.loginSignal.set( this.databaseService.getUserSignal() )
  //   console.log(" Signal: ", this.loginSignal());
  // });

  constructor(private router: Router, private carteleraService: CarteleraService){
  }

  @HostListener('window:scroll')
  scrollHandler() {
    this.isScrolled = window.scrollY > 10;
  }

  toggleMenu(){
    this.isMenuMobile = !this.isMenuMobile;
  }

  ngOnInit() {
    this.scrollHandler();
    this.isHomePage = this.getIsHomePage();
    this.isCarteleraPage = this.getIsCarteleraPage();

    if(localStorage.getItem('profile-icon')){
      this.iconSelectedUrl = localStorage.getItem('profile-icon');
    } else{
      // let randomAvatar = Math.floor(Math.random() * this.profileIconsUrl.length);
      // this.iconSelectedUrl =  this.profileIconsUrl[randomAvatar].url;

      // this.iconSelectedUrl =  this.profileIconsUrl[7].url;
    }

  }

  getIsHomePage(): boolean {
    const url = this.router.url;
    return url === '/';
  }

  getIsCarteleraPage(): boolean {
    const url = this.router.url;
    return url.includes('cartelera')
  }

    // Editar Avatar
  editAvatarOption(){
       this.isAvatarOnHover = false;
       this.toggleAvatarCollection();
  }

  changeAvatar(event: any){
    this.iconSelectedUrl =  this.profileIconsUrl[event.srcElement.id - 1].url;
    localStorage.setItem('profile-icon', this.iconSelectedUrl)
  }


  toggleAvatarCollection(){
    this.isAvatarOnHover = false;
    this.isAvatarCollectionOpen = !this.isAvatarCollectionOpen;
  }

  search(value: string){
    if(value.trim().length > 0){
      this.carteleraService.setSearchQuery(value);
      this.searchInput.nativeElement.value = '';
      this.router.navigate(['buscar'])
    }
  }


}
