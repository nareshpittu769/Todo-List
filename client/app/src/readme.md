## src/features/auth
``` Auth is a separate part of the app. It has its OWN PAGES: API's, Hooks, Signup, Login, refresh ```

## src/features/Lists (NewList + all lists pages)
``` Everything related to lists stays under lists/ : newList, viewAllLists,  ```

## src/features/dashboard 
``` dashboard is a not part of lists or auth, its a saparate feature it has stats, recent lists, overview ```

## src/components/layout
navbar.jsx
footer.jsx
```sidebar.jsx will goes here... because these are not part of any feature these are Global.```

## src/components/ui
Button.jsx
Model.jsx
```Input.jsx these ui components can be used by other Features components. ```

## src/services
httpClient.js --- axios setup
authToken.js ---- for access token in memory
```Any feature can call an http request by using these global services.```

## src/utils
dateUtils.js
validationUtil.js 
```these are helper functions used everywhere```

### A Full page (Route)   ---------------  features/<feature>/pages
### A Reusable UI (CARD/FORM/Button) ------ features/<feature>/components
### A Backend call (fetch/axios) ---------- features/<feature>/api
### Data feathing logic  ----------------- features/<feature>/hooks
### something used eveywhere ------------- components/layout or components/ui
### Axios, storage, tokens --------------- src/services
### Helper functions --------------------  src/utils 
