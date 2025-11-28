// Axe X 
#define PIN_X_CLK 2
#define PIN_X_DT 3

// Tir
#define PIN_BTN 4

// Axe Y
#define PIN_Y_CLK 6
#define PIN_Y_DT 5

// Variables
int x = 0;
int y = 0;
int max_grid = 10;

int currentStateCLK_X;
int lastStateCLK_X;

int currentStateCLK_Y;
int lastStateCLK_Y;

int ButtonPress = LOW;

void setup() {
  Serial.begin(9600);
  
  //Initialisation du port série
  Serial.println();
  Serial.println();
  Serial.println("0,0,0");

  //INPUT_PULLUP car on a des encodeurs (aucune résistance physique)
  pinMode(PIN_X_CLK, INPUT_PULLUP);
  pinMode(PIN_X_DT,  INPUT_PULLUP);
  pinMode(PIN_Y_CLK, INPUT_PULLUP);
  pinMode(PIN_Y_DT,  INPUT_PULLUP);

  pinMode(PIN_BTN, INPUT); //Résistance physique donc INPUT

  // Lecture des états
  lastStateCLK_X = digitalRead(PIN_X_CLK);
  lastStateCLK_Y = digitalRead(PIN_Y_CLK);
  ButtonPress = digitalRead(PIN_BTN);
}

void loop() {
  bool moved = false; 

  // Gestion axe X
  currentStateCLK_X = digitalRead(PIN_X_CLK);
  //Vérification si on tourne
  if (currentStateCLK_X != lastStateCLK_X && currentStateCLK_X == 1) {
    //Vérification du sens (horaire ou anti-horaire)
    if (digitalRead(PIN_X_DT) != currentStateCLK_X) {
      x++;
    } else {
      x--;
    }
    moved = true;
  }
  lastStateCLK_X = currentStateCLK_X;

  //Gestion  axe Y
  currentStateCLK_Y = digitalRead(PIN_Y_CLK);
  //Vérification si on tourne
  if (currentStateCLK_Y != lastStateCLK_Y && currentStateCLK_Y == 1) {
    //Vérification du sens (horaire ou anti-horaire)
    if (digitalRead(PIN_Y_DT) != currentStateCLK_Y) {
        y++;
    } else {
        y--;
    }
    moved = true;
  }
  lastStateCLK_Y = currentStateCLK_Y;

  // Gestion des limites de la grille
  if (x > max_grid - 1) x = max_grid - 1;
  if (x < 0) x = 0;
  if (y > max_grid - 1) y = max_grid - 1;
  if (y < 0) y = 0;

  //GESTION BOUTON
  int etat = digitalRead(PIN_BTN);
  
  if (etat != ButtonPress){
    delay(20); 
    ButtonPress = etat;
    
    //Envoie seulement à l'appuie du bouton
    if (ButtonPress == HIGH) {
        moved = true;
    }
  }

  //Envoie des données sur le port série
  if(moved){
    int tir;
    
    if (ButtonPress == HIGH){
      tir = 1; 
    } else {
      tir = 0;
    }

    Serial.print(x);
    Serial.print(",");
    Serial.print(y);
    Serial.print(",");
    Serial.println(tir); 
  }
  
  delay(5); 
}