package com.project.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AuthControl
{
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
}
