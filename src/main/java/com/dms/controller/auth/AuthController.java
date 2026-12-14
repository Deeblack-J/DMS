package com.dms.controller.auth;

import java.util.logging.Level;
import java.util.logging.Logger;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.dms.dto.auth.AccountDTO;
import com.dms.dto.auth.LoginRequestDTO;
import com.dms.dto.auth.LoginResultDTO;
import com.dms.service.auth.AuthService;

/*
 * 인증 요청 Controller
 * 요청값 검사 -> Service 호출 -> 결과에 따른 세션 생성, 화면 이동
 */
@Controller
public class AuthController
{
	/* ============================================================ */
	/* [1] 서버 로그													*/
	/* ============================================================ */
	/*
	 * 이 Class에서 발생한 서버 오류를 기록할 Logger
	 * AuthController.class.getName();
	 * "com.dms.controller.auth.AuthController" Class 이름
	 */
	private static final Logger LOGGER = Logger.getLogger(AuthController.class.getName());
	
	/* ============================================================ */
	/* [2] Service 연결												*/
	/* ============================================================ */
	/*
	 * 생성자로 전달받은 Service 보관
	 */
	private final AuthService authService;
	public AuthController(AuthService authService)
	{
		this.authService = authService;
	}
	
	/* ============================================================ */
	/* [3] 로그인 요청 처리												*/
	/* ============================================================ */
	@PostMapping("/auth/reqLog")
	public String login(LoginRequestDTO rqDto, RedirectAttributes ra, HttpServletRequest req)
	{
		//[3-1] 기존 로그인 여부 확인(false: 기존 세션 조회, 없으면 새로 생성하지 않음)
		HttpSession existingSession = req.getSession(false);
		if(existingSession != null && existingSession.getAttribute("loginStaffNo") != null)
		{
			return "redirect:/main";
		}
		
		//[3-2] 요청값 읽기
		String branchId = rqDto.getBranchId();
		String staffId = rqDto.getStaffId();
		String staffPw = rqDto.getStaffPw();
		//체크시(Y) true, 미체크시(null) false
		boolean saveBranchId = "Y".equals(rqDto.getSaveBranchId());
		
		//[3-3] 요청값 정리
		if(branchId != null) branchId = branchId.trim();
		if(staffId != null) staffId = staffId.trim();
		//정리한값을 Service에 전달할 DTO에 반영
		rqDto.setBranchId(branchId);
		rqDto.setStaffId(staffId);
		
		//[3-4] 미입력 검사
		String errorCode;
		if(branchId == null || branchId.isEmpty())
		{
			errorCode = "branchId_Required";
		}
		else if(staffId == null || staffId.isEmpty())
		{
			errorCode = "staffId_Required";
		}
		else if(staffPw == null || staffPw.isEmpty())
		{
			errorCode = "staffPw_Required";
		}
		else
		{
			//[3-5] Service 호출
			try
			{
				LoginResultDTO rsDto = authService.login(rqDto);
				errorCode = rsDto.getErrorCode();
				if(errorCode == null)
				{
					AccountDTO account = rsDto.getAccount();
					if(account == null)
					{
						throw new IllegalStateException("로그인 성공 결과에 계정 정보가 없습니다");
					}
					
					//[3-6] 로그인 세션 생성
					HttpSession session = req.getSession();
					
					req.changeSessionId();
					
					session.setAttribute("loginStaffNo", account.getStaffNo());
					session.setAttribute("loginStaffId", account.getStaffId());
					session.setAttribute("loginStaffName", account.getStaffName());
					session.setAttribute("loginBranchNo", account.getBranchNo());
					session.setAttribute("loginBranchId", account.getBranchId());
					session.setAttribute("loginBranchName", account.getBranchName());
					
					//기본 세션 만료 시간
					session.setMaxInactiveInterval(2 * 60 * 60);
					
					//메인 화면에서 로그인 성공 여부를 구분할 값
					ra.addFlashAttribute("loginCompleted", true);
					//지점ID 저장 체크 여부
					ra.addFlashAttribute("rememberBranch", saveBranchId);
					//인증에 성공한 계정의 지점ID
					ra.addFlashAttribute("branchToRemember", account.getBranchId());
					
					//[3-7] 로그인 성공 메인화면으로 이동
					return "redirect:/main";
				}
			}
			catch(RuntimeException e)
			{
				/*
				 * 서비스 호출 등의 실행 중 발생한 서버 오류 처리
				 */
				LOGGER.log(Level.SEVERE, "로그인 처리 중 서버 오류가 발생했습니다", e);
				errorCode = "request_Failed";
			}
		}
		
		//[3-8] 로그인 실패
		ra.addFlashAttribute("errorCode", errorCode);
		ra.addFlashAttribute("branchId", branchId);
		ra.addFlashAttribute("staffId", staffId);
		ra.addFlashAttribute("saveBranchId", saveBranchId);
		
		return "redirect:/";
	}
	
	/* ============================================================ */
	/* [4] 로그아웃													*/
	/* ============================================================ */
	@PostMapping("/auth/logout")
	public String logout(HttpServletRequest req)
	{
		HttpSession session = req.getSession(false);
		
		if(session != null)
		{
			session.invalidate();
		}
		return "redirect:/";
	}
	
}
