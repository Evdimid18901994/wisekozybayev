"use client"

import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@heroui/react";
import Image from "next/image";
import RegistrationModal from "../modals/registration.modal";
import LoginModal from "../modals/login.modal";
import {useState} from "react";


export const Logo = () => {
  return (
    <Image src = "/logopenny.png" alt="Penny" width={48} height={48} 
    className = "rounded-full border-1 mr-2 border-red-800" />
  );
};

export default function Header() {

  const navItems = [
    {href: "/", label: "Recipes"},
    {href: "/ingredients", label: "Ingredients"},
    {href: "/about", label: "About us"}
  ]

  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  return (
    <Navbar className="bg-white border-gray-600 border-b-1">
      <NavbarBrand>
        <Logo />
        <p className="font-bold text-inherit">WiseKozybayev</p>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">

        {navItems.map((item)=> {
          return (
            <NavbarItem key={item.href}>
              <Link color="foreground" href={item.href}>
                {item.label}
              </Link>
            </NavbarItem>
          )
        })}

      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Button as={Link} onPress = {()=> setIsLoginOpen(true)} className="bg-red-200 hover:bg-red-800 hover:text-red-200 text-red-800 hover:text-white " color="primary" href="#" variant="flat">
            LognIn
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link} onPress = {()=> setIsRegistrationOpen(true)} className="bg-red-800 hover:bg-red-200 hover:text-red-800 text-white " color="primary" href="#" variant="flat">
            Sign Up
          </Button>
        </NavbarItem>
      </NavbarContent>

        <RegistrationModal isOpen = {isRegistrationOpen} onClose = {()=> setIsRegistrationOpen(false)} />
        <LoginModal isOpen = {isLoginOpen} onClose = {()=> setIsLoginOpen(false)} />

    </Navbar>
  );
}
