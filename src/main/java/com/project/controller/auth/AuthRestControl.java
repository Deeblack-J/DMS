package com.project.controller.auth;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthRestControl
{
	@PostMapping("/auth/email/sendCode")
	public boolean sendCode(String memberEmail)
	{
		//이메일 형식 검사
		String emailRegex = "^[^\\s@]+@[^\\s@.]+(?:\\.[^\\s@.]+)+$";
		if(!memberEmail.matches(emailRegex)) return false;
		
		return false;
	}
}
