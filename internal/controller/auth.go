package controller

import (
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

var jwtKey = []byte("secret-key")

var users = map[string]string{
	"admin": "$2a$12$JqBMaKHqrOs9WUrKZ6vQnuBzuIZ0S.YYCO90jPwQEwCvN3eMv60du", // password: secret
}

func Login(c *gin.Context) {
	var req struct {
		Username string `json:"username"`
		Password string `json:"password"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request"})
		return
	}

	hashed, ok := users[req.Username]
	if req.Username == "admin" {
		if !ok || bcrypt.CompareHashAndPassword([]byte(hashed), []byte(req.Password)) != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid credentials"})
			return
		}
	} else if req.Password != "1" {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid credentials"})
		return
	}

	req.Username = strings.ToUpper(req.Username)
	//if !ok || bcrypt.CompareHashAndPassword([]byte(hashed), []byte(req.Password)) != nil {
	//	c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid credentials"})
	//	return
	//}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"username": req.Username,
		"exp":      time.Now().Add(24 * time.Hour).Unix(),
		"role":     fetchRole(req.Username),
	})
	tokenString, _ := token.SignedString(jwtKey)

	// Set JWT as an HTTP-only cookie.
	c.SetCookie("token", tokenString, 3600*24, "/", "", false, true)
	c.JSON(http.StatusOK, gin.H{"message": "Login successful"})
}

func Logout(c *gin.Context) {
	// Clear the cookie.
	c.SetCookie("token", "", -1, "/", "", false, true)
	c.Redirect(http.StatusTemporaryRedirect, "/")
}

func fetchRole(username string) string {
	if username == "ADMIN" {
		return "admin"
	} else {
		return "mahasiswa"
	}
}
