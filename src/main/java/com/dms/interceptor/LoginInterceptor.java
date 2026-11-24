package com.dms.interceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.springframework.web.servlet.HandlerInterceptor;

/*
 * 공통 로그인 검사 인터셉터
 * 
 * servlet-context.xml에 지정한 경로의 요청을 대상으로 함
 * Controller 실행 전 로그인 여부 검사
 * 로그인 화면 요청 : 로그인 상태일 경우 메인으로 이동
 * 업무 화면 요청 : 미로그인 상태이면 로그인 화면으로 이동
 */
public class LoginInterceptor implements HandlerInterceptor
{
	/* ============================================================ */
	/* [1] Controller 실행 전 로그인 검사								*/
	/* ============================================================ */
	@Override
	public boolean preHandle(HttpServletRequest req, HttpServletResponse resp, Object handler) throws Exception
	{
		//[1-1] 기존 세션 조회
		//	false: 기존 세션이 없으면 null 반환
		HttpSession session = req.getSession(false);
		//[1-2] 로그인 여부 확인
		boolean isLoggedIn = false;
		if(session != null && session.getAttribute("loginStaffNo") != null) isLoggedIn = true;
		//[1-3] 현재 요청 경로 확인
		// /dms를 제외한 경로 ex. /dms/main 요청이면 "/main"
		String path = req.getServletPath();
		//[1-4] 로그인 화면 요청 처리
		if("/".equals(path))
		{
			if(isLoggedIn)
			{
				//로그인된 사용자의 로그인화면 요청
				resp.sendRedirect(req.getContextPath() + "/main");
				//로그인 화면 Controller 실행 중단
				return false;
			}
			//미로그인 사용자의 로그인화면 요청
			return true;
		}
		//[1-5] 업무 화면 요청 처리
		if(!isLoggedIn)
		{
			//미로그인 사용자의 업무화면 요청 처리시 로그인 화면으로 이동
			resp.sendRedirect(req.getContextPath() + "/");
			//요청한 업무 Controller 실행 중단
			return false;
		}
		return true;
	}
}
