#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: "Site vitrine premium KEBAB HOLIC (Strasbourg) - thème Breaking Bad, Hero 3D Three.js, Framer Motion/GSAP, avis Google (Elfsight) + note Google via Places API, Google Maps, SEO local."

backend:
  - task: "GET /api/google-reviews - rating, total et avis (fallback statique + Places API si clé)"
    implemented: true
    working: true
    file: "/app/app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: "NA"
        -agent: "main"
        -comment: "Endpoint renvoie {rating, total, source, reviews[]}. Sans GOOGLE_PLACES_API_KEY/GOOGLE_PLACE_ID => fallback statique (rating 4.9, total 143, 6 avis). Avec clé => fetch Google Places Details. Tester: GET /api/google-reviews renvoie 200 + JSON valide avec rating numérique, total numérique, reviews tableau non vide (chaque review a author, rating, time, text, initial, color). Vérifier aussi route inconnue => 404 et GET /api/ root."
        -working: true
        -agent: "testing"
        -comment: "✅ ALL TESTS PASSED. Tested via backend_test.py: (1) GET /api/google-reviews returns 200 with correct JSON structure - rating=4.9, total=143, source='static', 6 reviews with all required fields (author, rating, time, text, initial, color). (2) GET /api/ returns 200 with message 'KEBAB HOLIC API'. (3) GET /api/nonexistent-route returns 404 with error field. (4) OPTIONS /api/google-reviews returns 204 with proper CORS headers (Access-Control-Allow-Origin, Access-Control-Allow-Methods, Access-Control-Allow-Headers). All endpoints working correctly in fallback mode (no Google API key configured)."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 1
  run_ui: false

test_plan:
  current_focus:
    - "GET /api/google-reviews - rating, total et avis (fallback statique + Places API si clé)"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    -agent: "main"
    -message: "MVP du site KEBAB HOLIC construit. Seul endpoint backend: GET /api/google-reviews. Merci de tester qu'il renvoie 200 avec un JSON correct (rating, total, reviews non vide). Pas de clé Google configurée => mode fallback statique attendu (source: 'static'). Tester aussi GET /api/root ou /api/ et une route inexistante (404)."
    -agent: "testing"
    -message: "Backend testing complete. All 4 tests passed: ✅ GET /api/google-reviews (returns correct fallback data with 6 reviews), ✅ GET /api/ (root endpoint), ✅ GET /api/nonexistent-route (404 handling), ✅ OPTIONS /api/google-reviews (CORS preflight). The backend API is fully functional. No critical issues found. Ready for main agent to summarize and finish."
