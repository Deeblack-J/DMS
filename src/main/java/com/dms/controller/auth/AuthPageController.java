package com.dms.controller.auth;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AuthPageController
{
	// 1. 최초 진입시 로그인 화면 표시(완)
	@GetMapping("/")
	public String loginPage()
	{
		return "auth/login";
	}
	
	//아이디 찾기 화면
	@GetMapping("/auth/findId")
	public String findIdPage()
	{
		return "auth/findId";
	}
	
	//비밀번호 찾기 이메일 인증 화면
	@GetMapping("/auth/findPw")
	public String findPwPage()
	{
		return "auth/findPw";
	}
	
	//가입요청 이메일 인증 화면
	@GetMapping("/auth/signupAuth")
	public String signupAuthPage()
	{
		return "auth/signupAuth";
	}
	
	//가입요청 조회 이메일 인증 화면
	@GetMapping("/auth/signupLookupAuth")
	public String signupLookupAuthPage()
	{
		return "auth/signupLookupAuth";
	}
	
	//새 비밀번호 설정 : 인증 검증 구현 전에는 인증 화면으로 이동
	@GetMapping("/auth/resetPw")
	public String resetPwPage()
	{
		// 추후 비밀번호 재설정 목적의 인증 상태 검증 후
		// return "auth/resetPw";
		return "redirect:/auth/findPw";
	}
	
	//가입요청 정보 입력 : 인증 검증 구현 전에는 인증 화면으로 이동
	@GetMapping("/auth/signupForm")
	public String signupFormPage()
	{
		// 추후 가입요청 목적의 인증 상태 검증 후
		// return "auth/signupForm";
		return "redirect:/auth/signupAuth";
	}
	
	//신청결과, 내역 : 조회 인증 검증 구현 전에는 인증 화면으로 이동
	@GetMapping("/auth/signupDetail")
	public String signupDetailPage()
	{
		// 추후 가입요청 조회 목적의 인증 상태 검증 및 내역 조회 후
		// return "auth/signupDetail";
		return "redirect:/auth/signupLookupAuth";
	}
}
