
//Axe X 
#define PIN_X_CLK 2
#define PIN_X_DT 3

//Tir
#define PIN_BTN 4

//Axe Y
#define PIN_Y_CLK 6
#define PIN_Y_DT 5

//Variable

int x = 0;
int y = 0;

int max_grid = 10;

int currentStateCLK_X;
int lastStateCLK_X;

int currentStateCLK_Y;
int lastStateCLK_Y;

int lastButtonPress = HIGH;

void setup() {

  // Configuration des pins
  pinMode(PIN_X_CLK, INPUT);
  pinMode(PIN_X_DT, INPUT);
  pinMode(PIN_Y_CLK, INPUT);
  pinMode(PIN_Y_DT, INPUT);

  pinMode(PIN_BTN, INPUT_PULLUP);

  // Setup Serial Monitor
  Serial.begin(9600);

  // Read the initial state of CLK
  lastStateCLK_X = digitalRead(PIN_X_CLK);
  lastStateCLK_Y = digitalRead(PIN_Y_CLK);
}

void loop() {
  bool moved = false; //Booléen pour savoir si on a bougé (on envoie lorsqu'on on bouge)

  //Gestion de l'axe X
  currentStateCLK_X = digitalRead(PIN_X_CLK);

  //Si CLK change d'état -> on tourne 
  if (currentStateCLK_X != lastStateCLK_X && lastStateCLK_X == 1) {

    //Vérifie le sens de rotation
    if (digitalRead(PIN_X_DT) != lastStateCLK_X) {
      x++;
    } else {
      x--;
    };
    moved = true;
  };
  lastStateCLK_X = currentStateCLK_X;

  //Gestion de l'axe Y
  currentStateCLK_Y = digitalRead(PIN_Y_CLK);
  //Si CLK change d'état -> on tourne 
  if (currentStateCLK_Y != lastStateCLK_Y && lastStateCLK_Y == 1) {

    //Vérifie le sens de rotation
    if (digitalRead(PIN_Y_DT) != currentStateCLK_Y) {
        y++;
    } else {
        y--;
    };
    moved = true;
  };
  lastStateCLK_Y = currentStateCLK_Y;

  //Gestion limitation de la grille
  if(x > max_grid -1) {
    x = 9;
  };

  if (x < 0){
    x = 0;
  };

  if (y > max_grid -1){
    y = 9;
  };

  if (y < 0){
    y = 0;
  };

  if(moved){
    Serial.print("Coordonnée X : \n");
    Serial.print(x);
    Serial.print("Coordonnée Y : \n");
    Serial.print(y);
  }

  delay(1);
};