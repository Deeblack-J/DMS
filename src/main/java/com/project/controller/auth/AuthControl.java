package com.project.controller.auth;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import com.project.dto.auth.SignupReqDTO;

@Controller
public class AuthControl
{
	@GetMapping("/")
	public String index()
	{
		return "redirect:/login";
	}
	@GetMapping("/login")
	public String viewLogin()
	{
		return "auth/login";
	}
	
	@GetMapping("/signup")
	public String viewSignup()
	{
		return "auth/signup";
	}
	
	@GetMapping("/findId")
	public String viewFindId()
	{
		return "auth/findId";
	}
	
	@GetMapping("/findPw")
	public String viewFindPw()
	{
		return "auth/findPw";
	}
	
	@PostMapping("/auth/signup")
	public String authSignup(SignupReqDTO dto)
	{
		return "redirect:/login";
	}
}
