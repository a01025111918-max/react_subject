package kr.co.iei.subject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import kr.co.iei.subject.medel.service.SubjectService;
import kr.co.iei.subject.medel.vo.Subject;

@CrossOrigin("*")
@RestController
@RequestMapping(value = "/subjects")
public class SubjectController {
	@Autowired
	private SubjectService subjectService;

	@GetMapping
	public ResponseEntity<?> selectSubjects(
			//@RequestParam(required = false)=> 클라이언트가 URL에 ?keyword=값 형식으로 보내는 쿼리 파라미터를 스프링이 받아서
			//메서드의 keyword 변수에 넣어주는 역할
			@RequestParam(required = false) String keyword,
			@RequestParam(defaultValue="1") int order
			){
			List<Subject> list = subjectService.selectSunjects(keyword,order);
			return ResponseEntity.ok(list);
	}
}
