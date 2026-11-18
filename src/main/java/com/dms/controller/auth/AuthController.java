package com.dms.controller.auth;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.dms.dto.auth.LoginRequestDTO;

@Controller
public class AuthController
{
	/* ============================================================ */
	/* [로그인 요청 처리]												*/
	/* ============================================================ */
	@PostMapping("/auth/reqLog")
	public String login(LoginRequestDTO dto, RedirectAttributes ra)
	{
		//[1] 요청값 정리
		//[1-1] 요청값 읽기
		String branchId = dto.getBranchId();
		String staffId = dto.getStaffId();
		String staffPw = dto.getStaffPw();
		//체크시 true, 미체크 시 false
		boolean saveBranchId = "Y".equals(dto.getSaveBranchId());
		
		//[1-2] 요청값 정리
		if(branchId != null) branchId = branchId.trim();
		if(staffId != null) staffId = staffId.trim();
		//정리한값 dto에 반영
		dto.setBranchId(branchId);
		dto.setStaffId(staffId);
		
		//[1-3] 미입력 검사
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
			/* 실제 로그인 처리*/
			errorCode = "request_Failed";
		}
		
		//[1-4] 실패 결과 및 유지할 입력값 전달
		ra.addFlashAttribute("errorCode", errorCode);
		ra.addFlashAttribute("branchId", branchId);
		ra.addFlashAttribute("staffId", staffId);
		ra.addFlashAttribute("saveBranchId", saveBranchId);
		
		return "redirect:/";
	}
}
