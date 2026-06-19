#!/usr/bin/env python3
"""
Backend API Tests for KEBAB HOLIC
Tests the Next.js backend API endpoints
"""

import requests
import json
import sys
from typing import Dict, Any

# Base URL from environment
BASE_URL = "https://holic-3d-showcase.preview.emergentagent.com/api"

def print_test_header(test_name: str):
    """Print a formatted test header"""
    print(f"\n{'='*80}")
    print(f"TEST: {test_name}")
    print(f"{'='*80}")

def print_result(passed: bool, message: str):
    """Print test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"{status}: {message}")

def test_google_reviews():
    """Test GET /api/google-reviews endpoint"""
    print_test_header("GET /api/google-reviews")
    
    try:
        url = f"{BASE_URL}/google-reviews"
        print(f"Request: GET {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        # Check status code
        if response.status_code != 200:
            print_result(False, f"Expected status 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
        
        # Parse JSON
        try:
            data = response.json()
            print(f"Response JSON: {json.dumps(data, indent=2, ensure_ascii=False)}")
        except json.JSONDecodeError as e:
            print_result(False, f"Invalid JSON response: {e}")
            print(f"Response text: {response.text}")
            return False
        
        # Validate structure
        all_checks_passed = True
        
        # Check rating
        if 'rating' not in data:
            print_result(False, "Missing 'rating' field")
            all_checks_passed = False
        elif not isinstance(data['rating'], (int, float)):
            print_result(False, f"'rating' should be a number, got {type(data['rating'])}")
            all_checks_passed = False
        elif abs(data['rating'] - 4.9) > 0.1:
            print_result(False, f"Expected rating ~4.9, got {data['rating']}")
            all_checks_passed = False
        else:
            print_result(True, f"rating = {data['rating']} (expected ~4.9)")
        
        # Check total
        if 'total' not in data:
            print_result(False, "Missing 'total' field")
            all_checks_passed = False
        elif not isinstance(data['total'], int):
            print_result(False, f"'total' should be a number, got {type(data['total'])}")
            all_checks_passed = False
        elif abs(data['total'] - 143) > 10:
            print_result(False, f"Expected total ~143, got {data['total']}")
            all_checks_passed = False
        else:
            print_result(True, f"total = {data['total']} (expected ~143)")
        
        # Check source
        if 'source' not in data:
            print_result(False, "Missing 'source' field")
            all_checks_passed = False
        elif data['source'] != 'static':
            print_result(False, f"Expected source='static' (no API key), got '{data['source']}'")
            all_checks_passed = False
        else:
            print_result(True, f"source = '{data['source']}' (expected 'static')")
        
        # Check reviews array
        if 'reviews' not in data:
            print_result(False, "Missing 'reviews' field")
            all_checks_passed = False
        elif not isinstance(data['reviews'], list):
            print_result(False, f"'reviews' should be an array, got {type(data['reviews'])}")
            all_checks_passed = False
        elif len(data['reviews']) == 0:
            print_result(False, "reviews array is empty")
            all_checks_passed = False
        elif len(data['reviews']) != 6:
            print_result(False, f"Expected 6 reviews in fallback mode, got {len(data['reviews'])}")
            all_checks_passed = False
        else:
            print_result(True, f"reviews array has {len(data['reviews'])} items (expected 6)")
            
            # Validate each review object
            required_fields = ['author', 'rating', 'time', 'text', 'initial', 'color']
            for i, review in enumerate(data['reviews']):
                review_valid = True
                for field in required_fields:
                    if field not in review:
                        print_result(False, f"Review {i}: missing '{field}' field")
                        all_checks_passed = False
                        review_valid = False
                
                if review_valid:
                    # Check types
                    if not isinstance(review['author'], str) or not review['author']:
                        print_result(False, f"Review {i}: 'author' should be non-empty string")
                        all_checks_passed = False
                    if not isinstance(review['rating'], int) or not (1 <= review['rating'] <= 5):
                        print_result(False, f"Review {i}: 'rating' should be 1-5, got {review['rating']}")
                        all_checks_passed = False
                    if not isinstance(review['time'], str) or not review['time']:
                        print_result(False, f"Review {i}: 'time' should be non-empty string")
                        all_checks_passed = False
                    if not isinstance(review['text'], str) or not review['text']:
                        print_result(False, f"Review {i}: 'text' should be non-empty string")
                        all_checks_passed = False
                    if not isinstance(review['initial'], str) or not review['initial']:
                        print_result(False, f"Review {i}: 'initial' should be non-empty string")
                        all_checks_passed = False
                    if not isinstance(review['color'], str) or not review['color']:
                        print_result(False, f"Review {i}: 'color' should be non-empty string")
                        all_checks_passed = False
            
            if all_checks_passed:
                print_result(True, "All review objects have correct structure")
        
        return all_checks_passed
        
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {e}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {e}")
        return False

def test_root_endpoint():
    """Test GET /api/ (root) endpoint"""
    print_test_header("GET /api/ (root)")
    
    try:
        url = f"{BASE_URL}/"
        print(f"Request: GET {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        # Check status code
        if response.status_code != 200:
            print_result(False, f"Expected status 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
        
        # Parse JSON
        try:
            data = response.json()
            print(f"Response JSON: {json.dumps(data, indent=2)}")
        except json.JSONDecodeError as e:
            print_result(False, f"Invalid JSON response: {e}")
            print(f"Response text: {response.text}")
            return False
        
        # Check for message field
        if 'message' not in data:
            print_result(False, "Missing 'message' field in response")
            return False
        
        if data['message'] != 'KEBAB HOLIC API':
            print_result(False, f"Expected message='KEBAB HOLIC API', got '{data['message']}'")
            return False
        
        print_result(True, f"Root endpoint returned correct message: '{data['message']}'")
        return True
        
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {e}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {e}")
        return False

def test_nonexistent_route():
    """Test GET /api/nonexistent-route (404 handling)"""
    print_test_header("GET /api/nonexistent-route (404)")
    
    try:
        url = f"{BASE_URL}/nonexistent-route"
        print(f"Request: GET {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        # Check status code
        if response.status_code != 404:
            print_result(False, f"Expected status 404, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
        
        # Parse JSON
        try:
            data = response.json()
            print(f"Response JSON: {json.dumps(data, indent=2)}")
        except json.JSONDecodeError as e:
            print_result(False, f"Invalid JSON response: {e}")
            print(f"Response text: {response.text}")
            return False
        
        # Check for error field
        if 'error' not in data:
            print_result(False, "Missing 'error' field in 404 response")
            return False
        
        print_result(True, f"404 response has 'error' field: '{data['error']}'")
        return True
        
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {e}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {e}")
        return False

def test_cors_preflight():
    """Test OPTIONS /api/google-reviews (CORS preflight)"""
    print_test_header("OPTIONS /api/google-reviews (CORS)")
    
    try:
        url = f"{BASE_URL}/google-reviews"
        print(f"Request: OPTIONS {url}")
        
        response = requests.options(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        # Check status code (accept both 200 and 204 - both are valid for OPTIONS)
        if response.status_code not in [200, 204]:
            print_result(False, f"Expected status 200 or 204, got {response.status_code}")
            return False
        else:
            print_result(True, f"Status code {response.status_code} is valid for OPTIONS")
        
        # Check CORS headers
        headers = response.headers
        print(f"Response Headers: {dict(headers)}")
        
        all_checks_passed = True
        
        if 'Access-Control-Allow-Origin' not in headers:
            print_result(False, "Missing 'Access-Control-Allow-Origin' header")
            all_checks_passed = False
        else:
            print_result(True, f"Access-Control-Allow-Origin: {headers['Access-Control-Allow-Origin']}")
        
        if 'Access-Control-Allow-Methods' not in headers:
            print_result(False, "Missing 'Access-Control-Allow-Methods' header")
            all_checks_passed = False
        else:
            print_result(True, f"Access-Control-Allow-Methods: {headers['Access-Control-Allow-Methods']}")
        
        if 'Access-Control-Allow-Headers' not in headers:
            print_result(False, "Missing 'Access-Control-Allow-Headers' header")
            all_checks_passed = False
        else:
            print_result(True, f"Access-Control-Allow-Headers: {headers['Access-Control-Allow-Headers']}")
        
        return all_checks_passed
        
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {e}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {e}")
        return False

def main():
    """Run all backend tests"""
    print("\n" + "="*80)
    print("KEBAB HOLIC BACKEND API TESTS")
    print(f"Base URL: {BASE_URL}")
    print("="*80)
    
    results = {
        "GET /api/google-reviews": test_google_reviews(),
        "GET /api/ (root)": test_root_endpoint(),
        "GET /api/nonexistent-route (404)": test_nonexistent_route(),
        "OPTIONS /api/google-reviews (CORS)": test_cors_preflight(),
    }
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 All tests passed!")
        sys.exit(0)
    else:
        print(f"\n⚠️  {total - passed} test(s) failed")
        sys.exit(1)

if __name__ == "__main__":
    main()
