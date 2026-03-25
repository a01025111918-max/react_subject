package kr.co.iei.webconfig;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

	 @Override
	    public void addCorsMappings(CorsRegistry registry) {
	        registry.addMapping("/**") // 모든 URL
	                .allowedOrigins("http://localhost:5173") // React 개발 서버
	                .allowedMethods("GET","POST","PUT","DELETE","OPTIONS") // 필요한 메서드
	                .allowCredentials(true);
	    }
	
	
}
